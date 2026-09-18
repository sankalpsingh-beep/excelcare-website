import { useEffect, useRef, useState } from "react";
import doctorImage from "../../assets/images/Doctors/karthik.jpg";
import ContactFooter from "../../components/home/ContactFooter";

// Add these ortho-specific Indian hospital images in this folder:
// src/assets/images/Specialities/orthopaedics/
import heroImage from "../../assets/images/Specialities/orthopaedics/Best Orthopedic Surgeon Frisco, Tx _ Specialized Joint & Sports Injury Care.jpg";
import heroVideo from "../../assets/images/Specialities/orthopaedics/ortho hero.mp4";
import overviewImage from "../../assets/images/Specialities/orthopaedics/ortho-consultation.jpg";
import diagnosticsImage from "../../assets/images/Specialities/orthopaedics/indian-general-practitioner-nurse-examine-hospital-records-x-ray-tests.jpg";
import kneeIntroImage from "../../assets/images/Specialities/orthopaedics/knee.jpg";
import kneeTotalImage from "../../assets/images/Specialities/orthopaedics/knee-total-replacement.jpg";
import kneePartialImage from "../../assets/images/Specialities/orthopaedics/ortho-diagnostics.jpg";
import kneeBilateralImage from "../../assets/images/Specialities/orthopaedics/surgeons-passing-scissors-each-other.jpg";
import kneeRevisionImage from "../../assets/images/Specialities/orthopaedics/Best Orthopedic Surgeon Frisco, Tx _ Specialized Joint & Sports Injury Care.jpg";

import galleryConsultationImage from "../../assets/images/Specialities/orthopaedics/ortho-condition-assessment.jpg";
import galleryXrayImage  from "../../assets/images/Specialities/orthopaedics/knee-total-replacement.jpg";
import galleryPhysioImage from "../../assets/images/Specialities/orthopaedics/Restoring Mobility and Enhancing Quality of Life 🦴🏃_♂️🌟.jpg";
import galleryRecoveryImage from "../../assets/images/Specialities/orthopaedics/Discover Trusted and Best Care Senior Services at Antara Senior Care.jpg";

const C = {
  // Excelcare primary teal requested for this page
  teal: "#0D8182",
  tealDark: "#0D8182",
  tealDeep: "#0D8182",
  tealMid: "#0D8182",
  tealGlow: "#0D8182",
  tealSoft: "rgba(13,129,130,0.14)",
  tealFaint: "rgba(13,129,130,0.08)",
  gold: "#0D8182",
  goldLight: "#0D8182",
  goldPale: "#ffffff",
  white: "#ffffff",
  offWhite: "#eefafa",
  ink: "#0D8182",
  bodyDark: "#0b4f50",
  bodyMid: "#4b7378",
  border: "rgba(13,129,130,0.16)",
  fD: '"DM Serif Display","Playfair Display",Georgia,serif',
  fB: '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};

const conditions = [
  { title: "Fractures and Trauma", body: "Diagnosis and surgical or non-surgical management of broken bones." },
  { title: "Joint Replacement", body: "Hip, knee, ankle, elbow and shoulder replacement surgeries for arthritis and joint damage." },
  { title: "Spine Disorders", body: "Treatment of disc problems, spondylosis, scoliosis and spinal stenosis." },
  { title: "Sports Injuries", body: "Management of ligament tears, tendon injuries and overuse conditions." },
  { title: "Arthritis and Rheumatoid Conditions", body: "Care for osteoarthritis, rheumatoid arthritis and related disorders." },
  { title: "Paediatric Orthopaedics", body: "Assessment and treatment of bone and joint conditions in children." },
  { title: "Foot and Ankle Disorders", body: "Management of flat foot, bunions, heel pain and ankle instability." },
  { title: "Hand and Wrist Conditions", body: "Treatment of carpal tunnel syndrome, trigger finger and wrist fractures." },
  { title: "Bone Infections", body: "Diagnosis and treatment of infections affecting bones." },
  { title: "Tumours of Bone and Soft Tissue", body: "Evaluation and referral for benign and malignant musculoskeletal tumours." },
];

const symptoms = [
  "Joint Pain or Stiffness — Persistent pain, swelling or limited movement in any joint.",
  "Bone Pain or Tenderness — Localised pain after injury or without an obvious cause.",
  "Back or Neck Pain — Pain that is persistent, radiating or associated with numbness or weakness.",
  "Difficulty Walking or Standing — Problems with balance, gait, or bearing weight on a limb.",
  "Swelling or Deformity of a Limb — Visible swelling, abnormal shape, or asymmetry in a limb or joint.",
  "Numbness or Tingling — Loss of sensation or pins-and-needles in arms, hands, legs, or feet.",
  "Muscle Weakness — Unexplained weakness affecting daily activities or mobility.",
  "Clicking or Locking of Joints — Joints that catch, lock, or make grinding sounds during movement.",
];

const services = [
  { title: "Orthopaedic consultation and clinical assessment", body: "Evaluation of bone, joint, muscle and spine-related problems." },
  { title: "Joint replacement surgery", body: "Hip, knee and shoulder replacement for severe joint damage or arthritis." },
  { title: "Arthroscopic surgery", body: "Keyhole procedures for joint injuries with smaller cuts and faster recovery." },
  { title: "Fracture fixation and trauma surgery", body: "Treatment for fractures, dislocations and accident-related injuries." },
  { title: "Spine surgery and minimally invasive spinal procedures", body: "Surgical care for selected spine conditions causing pain or nerve symptoms." },
  { title: "Sports injury management and rehabilitation", body: "Care for ligament, tendon and muscle injuries with recovery support." },
  { title: "Pain management and injection therapies", body: "Non-surgical options to reduce pain and improve movement." },
  { title: "Physiotherapy and speciality coordination", body: "Combined care with physiotherapy and other departments when needed." },
];

const diagnostics = [
  "X-ray and fluoroscopy",
  "CT scanning",
  "Bone density (DEXA) scan",
  "Ultrasound-guided injections and aspirations",
  "Nerve conduction studies in coordination with neurology",
  "Blood investigations and pre-operative assessment",
];

const kneeProcedures = [
  {
    title: "Total Knee Replacement",
    subtitle: "Full resurfacing of the joint",
    body: "The worn knee joint surface is completely resurfaced with smooth metal and medical-grade plastic. Ideal for advanced or widespread arthritis affecting multiple compartments.",
    stat: "~2 hrs",
    statLabel: "Procedure time",
    img: kneeTotalImage,
  },
  {
    title: "Partial Replacement",
    subtitle: "Preserving healthy bone and tissue",
    body: "Only the damaged section of the knee is replaced. Smaller incision, less blood loss and often a faster, more natural recovery with preserved bone stock.",
    stat: "Faster",
    statLabel: "Recovery vs total",
    img: kneePartialImage,
  },
  {
    title: "Bilateral Replacement",
    subtitle: "Both knees in one or two stages",
    body: "Both knees replaced either simultaneously or in stages, based on health assessment and surgical planning. Reduces overall rehabilitation time when done together.",
    stat: "2-stage",
    statLabel: "Planning option",
    img: kneeBilateralImage,
  },
  {
    title: "Revision Replacement",
    subtitle: "Specialised implant renewal",
    body: "Replacing a worn or loosened previous implant. A complex procedure requiring specialist expertise and careful pre-operative planning.",
    stat: "Expert",
    statLabel: "Team required",
    img: kneeRevisionImage,
  },
];

const journey = [
  "Consultation & assessment — You meet your surgeon, who examines your knee, reviews your history, and answers your questions.",
  "Diagnosis & planning — X-rays or scans and basic tests confirm the diagnosis and shape a treatment plan made just for you.",
  "Pre-surgery preparation — Simple guidance on medications, fasting, and how to prepare your home for an easy recovery.",
  "Surgery day — Your procedure takes around one to two hours, under spinal or general anaesthesia, in a modern operating theatre.",
  "Recovery & physiotherapy — Most patients stand and take first steps with support within a day or two, guided by our physiotherapists.",
  "Back to life — With home exercises and follow-ups, most patients walk comfortably within weeks and resume normal activities over the following months.",
];

const faqs = [
  { q: "What conditions does an Orthopaedic specialist treat?", a: "An Orthopaedics specialist evaluates and manages conditions affecting bones, joints, muscles, tendons, ligaments and the spine, including fractures, arthritis, sports injuries and back pain." },
  { q: "When should I see an Orthopaedics specialist instead of a General Physician?", a: "You should consult an Orthopaedic specialist if you have persistent joint pain, swelling, difficulty walking, reduced movement, sports injuries, fractures, back pain or pain after an injury. At Excelcare Hospital, our Orthopaedics team provides focused evaluation, diagnosis and treatment for bone, joint and spine-related conditions." },
  { q: "Is surgery always necessary for orthopaedic conditions?", a: "No. Many orthopaedic conditions are successfully managed with physiotherapy, medication, bracing, injections or lifestyle changes. At Excelcare Hospital, surgery is recommended only when conservative treatment has not provided adequate relief or when it is clinically necessary." },
  { q: "Do I need to bring previous reports?", a: "Yes, please carry earlier X-rays, MRI or CT scans, blood reports, discharge summaries if any, and a list of current medicines whenever available. These help the Orthopaedics team at Excelcare Hospital understand your condition better and plan the right treatment." },
  { q: "How do I know if I need a knee replacement?", a: "If knee pain limits your daily life — walking, stairs, sleep — and medication, physiotherapy, or injections are no longer helping, it may be time to consider surgery. A consultation and a simple X-ray will give you a clear answer. Surgery is always the last step, not the first." },
  { q: "How soon can I walk after knee replacement?", a: "Most patients stand and take their first supported steps within a day or two. With physiotherapy, many are walking comfortably within a few weeks, driving in around 4–6 weeks, and back to most normal activities over the following months." },
];

// ── Intersection observer hook ─────────────────────────────────────────────
function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "", dir = "up" }) {
  const [ref, visible] = useFadeIn();
  const y = dir === "up" ? "36px" : dir === "down" ? "-24px" : "0";
  const x = dir === "left" ? "-36px" : dir === "right" ? "36px" : "0";
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate3d(0,0,0)" : `translate3d(${x},${y},0)`,
      transition: `opacity .8s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .8s cubic-bezier(.16,1,.3,1) ${delay}ms`,
    }}>{children}</div>
  );
}

function Tag({ children, dark = false }) {
  return (
    <span className={dark ? "o-tag o-tag-dark" : "o-tag"}>
      <span className="o-tag-dot" />{children}
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Decorative SVG bone ────────────────────────────────────────────────────
function BoneSVG({ size = 80, opacity = 0.07, rotate = 0, color = "#ffffff" }) {
  return (
    <svg width={size} height={size * 0.42} viewBox="0 0 200 84" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ opacity, transform: `rotate(${rotate}deg)`, pointerEvents: "none", flexShrink: 0 }}>
      <ellipse cx="24" cy="42" rx="22" ry="14" fill={color} />
      <ellipse cx="18" cy="26" rx="14" ry="14" fill={color} />
      <ellipse cx="18" cy="58" rx="14" ry="14" fill={color} />
      <rect x="36" y="30" width="128" height="24" rx="12" fill={color} />
      <ellipse cx="176" cy="42" rx="22" ry="14" fill={color} />
      <ellipse cx="182" cy="26" rx="14" ry="14" fill={color} />
      <ellipse cx="182" cy="58" rx="14" ry="14" fill={color} />
    </svg>
  );
}

// ── Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="o-hero">
      <video
        className="o-hero-bg-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate nofullscreen"
        aria-hidden="true"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="o-hero-bg-overlay" aria-hidden="true" />

      <div className="o-wrap o-hero-wrap">
        <div className="o-hero-layout o-hero-layout-bg">
          <FadeIn dir="left">
            <Tag dark>Orthopaedics · Excelcare Hospital</Tag>

            <h1 className="o-hero-title">
              Comprehensive Orthopaedic Care at <em>ExcelCare</em>
            </h1>

            <p className="o-hero-copy">
              Expert diagnosis, treatment and rehabilitation for bone, joint,
              muscle, sports-injury and spine conditions.
            </p>

            <div className="o-hero-actions">
              <a href="/book-appointment" className="o-btn o-btn-light">
                Request an Appointment <ArrowIcon />
              </a>

              <a href="tel:08049058810" className="o-btn o-btn-outline">
                Call 080 4905 8810
              </a>
            </div>

            <div className="o-hero-pills">
              <span>Bone &amp; Joint Care</span>
              <span>Spine Conditions</span>
              <span>Sports Injuries</span>
              <span>Rehabilitation</span>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── Overview ───────────────────────────────────────────────────────────────
function Overview() {
  return (
    <section className="o-section o-section-light">
      <div className="o-wrap">
        <div className="o-overview-grid">
          <FadeIn>
            <Tag>Speciality Overview</Tag>
            <h2 className="o-section-title dark">
              Complete care for <em>movement, strength and recovery.</em>
            </h2>
            <p className="o-large-copy">
              The Orthopaedics Department provides comprehensive evaluation and
              treatment for patients with bone fractures, joint disorders, spine
              conditions, sports injuries, and musculoskeletal problems. The team
              focuses on accurate diagnosis, surgical and non-surgical management,
              and guided rehabilitation to restore mobility and quality of life.
            </p>
          </FadeIn>

          <FadeIn delay={120}>
            <div className="o-overview-img-wrap">
              <img
                src={overviewImage}
                alt="Indian doctor examining a patient's knee"
                className="o-overview-img"
              />
              <div className="o-overview-bone-deco">
                <BoneSVG size={88} opacity={0.12} rotate={-12} color={C.teal} />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── Conditions ─────────────────────────────────────────────────────────────
function Conditions() {
  return (
    <section className="o-section o-section-dark">
      <div className="o-wrap">
        {/* Bone deco */}
        <div style={{ position:"absolute", top:28, right:40, zIndex:1 }}><BoneSVG size={96} opacity={0.06} rotate={8} /></div>
        <div style={{ position:"absolute", bottom:40, left:30, zIndex:1 }}><BoneSVG size={64} opacity={0.05} rotate={-40} /></div>

        <FadeIn>
          <Tag dark>Conditions Treated</Tag>
          <h2 className="o-section-title light">
            Orthopaedic conditions we <em>evaluate and manage.</em>
          </h2>
          <p className="o-section-copy light">
            Care for fractures, arthritis, sports injuries, spine concerns and complex
            musculoskeletal problems.
          </p>
        </FadeIn>

        <div className="o-condition-layout">
          <div className="o-condition-list">
            {conditions.map((item, i) => (
              <article
                key={item.title}
                className="o-condition-tab"
              >
                <span className="o-ctab-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="o-condition-card-copy">
                  <strong>{item.title}</strong>
                  <small>{item.body}</small>
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Services ──────────────────────────────────────────────────────────────
function Services() {
  const [showAll, setShowAll] = useState(false);
  const visibleServices = showAll ? services : services.slice(0, 4);

  return (
    <section className={`o-section o-section-light o-core-section ${showAll ? "services-expanded" : "services-collapsed"}`}>
      <div className="o-wrap">
        <FadeIn>
          <Tag>Available Treatments and Services</Tag>
          <h2 className="o-section-title dark">
            Care that combines treatment and <em>rehabilitation.</em>
          </h2>
        </FadeIn>

        <div className="o-service-grid o-service-grid-core">
          {visibleServices.map((item, index) => (
            <FadeIn key={item.title} delay={index * 35}>
              <article className="o-service-card">
                <span className="o-card-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="o-services-toggle-wrap">
          <button
            type="button"
            className="o-services-toggle"
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
          >
            {showAll ? "Show fewer services" : `View all services (${services.length - 4} more)`}
          </button>
        </div>
      </div>
    </section>
  );
}

function Symptoms() {
  return (
    <section className="o-section o-section-light o-detail-section">
      <div className="o-wrap">
        <Tag>Common Symptoms</Tag>
        <h2 className="o-section-title dark">
          When your body signals that it needs <em>specialist attention.</em>
        </h2>
        <div className="o-check-list o-check-list-compact">
          {symptoms.map((item) => (
            <div key={item} className="o-check-item">
              <span className="o-ci-dot" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Diagnostics ────────────────────────────────────────────────────────────
function Diagnostics() {
  return (
    <section className="o-section o-diag-section">
      <div className="o-wrap">
        <div className="o-diagnostic-layout">
          <FadeIn dir="left">
            <Tag dark>Diagnostic Facilities</Tag>
            <h2 className="o-section-title light">
              Clinical support for <em>accurate evaluation.</em>
            </h2>
            <p className="o-section-copy light">
              Diagnostic support helps the Orthopaedics team understand the problem
              clearly and plan the right treatment pathway.
            </p>
            <div className="o-diag-img-wrap">
              <img
                src={diagnosticsImage}
                alt="Orthopaedic diagnostic imaging support at Excelcare Hospital"
                className="o-diag-img"
              />
            </div>
          </FadeIn>

          <FadeIn delay={120} dir="right">
            <div className="o-diagnostic-card">
              {diagnostics.map((item) => (
                <div key={item} className="o-diag-item">
                  <span className="o-diag-dot" />
                  <strong>{item}</strong>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── Knee Replacement — card grid (replaces interactive tabs) ───────────────
function KneeReplacement() {
  return (
    <section className="o-section o-knee-section">
      <div className="o-wrap">
        <div style={{ position:"absolute", top:32, right:50, zIndex:1 }}><BoneSVG size={110} opacity={0.07} rotate={-14} color={C.teal} /></div>

        <FadeIn>
          <Tag>Advanced Knee Replacement · South Bangalore</Tag>
          <h2 className="o-section-title dark">
            Walk Again — <em>Without the Pain.</em>
          </h2>
          <p className="o-section-copy dark">
            Get back to walking, climbing stairs, and doing what you love. Our senior
            knee specialists combine global best practices with honest, transparent
            pricing — so you can choose surgery with confidence.
          </p>
        </FadeIn>

        <div className="o-knee-trust">
          <span>NABH-Accredited Hospital</span>
          <span>5000+ Joint Replacements</span>
          <span>98%+ Success Rate</span>
          <span>70+ Yrs Combined Experience</span>
          <span>Insurance / Cashless</span>
        </div>

        {/* What is knee replacement */}
        <div className="o-knee-intro">
          <FadeIn dir="left">
            <div className="o-knee-intro-text">
              <h3>What Is Knee Replacement Surgery?</h3>
              <p>
                Knee replacement (knee arthroplasty) removes the worn, damaged surfaces
                of the knee joint and replaces them with smooth artificial components
                made of metal alloy and medical-grade plastic. The result is a stable,
                natural-feeling joint that relieves pain and restores movement. Modern
                implants are designed to last 15–20 years or more.
              </p>
              <p style={{ marginTop: 14 }}>
                Surgery is usually considered when knee pain limits everyday life and
                non-surgical treatments are no longer helping. A consultation will give
                you clear answers.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={100} dir="right">
            <div className="o-knee-intro-img-wrap">
              <img
                src={kneeIntroImage}
                alt="Indian patient discussing knee replacement with orthopaedic doctor"
                className="o-knee-intro-img"
              />
            </div>
          </FadeIn>
        </div>

        {/* Procedure cards */}
        <FadeIn>
          <h3 className="o-knee-cards-heading">Types of Knee Replacement</h3>
        </FadeIn>

        <div className="o-knee-cards">
          {kneeProcedures.map((proc, i) => (
            <FadeIn key={proc.title} delay={i * 80} dir="up">
              <article className="o-knee-card">
                <div className="o-knee-card-img-wrap">
                  <img src={proc.img} alt={proc.title} className="o-knee-card-img" />
                  <div className="o-knee-card-stat">
                    <strong>{proc.stat}</strong>
                    <span>{proc.statLabel}</span>
                  </div>
                </div>
                <div className="o-knee-card-body">
                  <span className="o-knee-card-eyebrow">{proc.subtitle}</span>
                  <h4>{proc.title}</h4>
                  <p>{proc.body}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Journey ────────────────────────────────────────────────────────────────
function Journey() {
  return (
    <section className="o-section o-section-light">
      <div className="o-wrap">
        <FadeIn>
          <Tag>Your Treatment Journey</Tag>
          <h2 className="o-section-title dark">
            What to expect — <em>step by step.</em>
          </h2>
          <p className="o-section-copy dark">
            From your first consultation to your return to everyday life, here is what
            your journey with us looks like.
          </p>
        </FadeIn>

        <div className="o-journey-grid">
          {journey.map((item, i) => (
            <FadeIn delay={i * 70} key={item} dir="up">
              <article className="o-journey-card">
                <div className="o-journey-bone-deco"><BoneSVG size={46} opacity={0.08} rotate={i % 2 === 0 ? 0 : 90} color={C.teal} /></div>
                <span className="o-journey-num">{String(i + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Image gallery strip ────────────────────────────────────────────────────
function GalleryStrip() {
  const imgs = [
    { src: galleryConsultationImage, alt: "Indian orthopaedic specialist consultation at Excelcare Hospital", label: "Consultation" },
    { src: galleryXrayImage, alt: "Orthopaedics doctor reviewing bone and joint X-ray", label: "Diagnosis" },
    { src: galleryPhysioImage, alt: "Indian physiotherapist supporting orthopaedic rehabilitation", label: "Rehabilitation" },
    { src: galleryRecoveryImage, alt: "Indian patient recovery after orthopaedic care", label: "Recovery" },
  ];
  return (
    <div className="o-gallery-strip">
      {imgs.map((img, i) => (
        <FadeIn key={`${img.label}-${i}`} delay={i * 60} dir="up">
          <div className="o-gallery-item">
            <img src={img.src} alt={img.alt} />
            <span>{img.label}</span>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

// ── FAQ ────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="o-section o-section-dark">
      <div className="o-wrap">
        <div style={{ position:"absolute", bottom:40, right:48, zIndex:1 }}><BoneSVG size={80} opacity={0.06} rotate={30} /></div>
        <FadeIn>
          <Tag dark>Frequently Asked Questions</Tag>
          <h2 className="o-section-title light">
            Clear answers for <em>patients and families.</em>
          </h2>
        </FadeIn>
        <div className="o-faq-list">
          {faqs.map((item, i) => (
            <div className="o-faq-item" key={`${item.q}-${i}`}>
              <button type="button" onClick={() => setOpen(open === i ? null : i)}>
                <span>{item.q}</span>
                <strong>{open === i ? "−" : "+"}</strong>
              </button>
              {open === i && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Doctor CTA ─────────────────────────────────────────────────────────────
function DoctorsCTA() {
  return (
    <section className="o-section o-cta-section">
      <div className="o-wrap">
        <div className="o-cta-card">
          <FadeIn dir="left">
            <Tag dark>Doctors Associated with the Speciality</Tag>
            <h2 className="o-section-title light">
              Meet the specialists behind <em>your care.</em>
            </h2>
            <p className="o-section-copy light">
              Choosing the right specialist is an important step. The Orthopaedics team
              at Excelcare Hospital evaluates your condition, explains your options
              clearly, and plans care based on your diagnosis, lifestyle and recovery
              goals.
            </p>
          </FadeIn>
          <FadeIn delay={120} dir="right">
            <div className="o-doctor-card">
              <div className="o-doctor-img-wrap">
                <img
                  src={doctorImage}
                  alt="Dr. Karthick Hunse"
                  className="o-doctor-img"
                />
              </div>
              <div className="o-doctor-info">
                <span>Lead Orthopaedics Consultant</span>
                <h3>Dr. Karthick Hunse</h3>
                <p>Orthopaedics</p>
                <a href="/doctors/dr-karthick-hunse">
                  View Doctor Profile <ArrowIcon />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── Compact secondary information ─────────────────────────────────────────
function MoreInformation() {
  const [openSection, setOpenSection] = useState(null);

  const sections = [
    { id: "overview", label: "Speciality Overview", content: <Overview /> },
    { id: "symptoms", label: "Common Symptoms", content: <Symptoms /> },
    { id: "diagnostics", label: "Diagnostic Facilities", content: <Diagnostics /> },
    { id: "knee", label: "Knee Replacement", content: <KneeReplacement /> },
    { id: "journey", label: "Treatment Journey", content: <Journey /> },
    { id: "gallery", label: "Care Gallery", content: <GalleryStrip /> },
  ];

  const selected = sections.find((section) => section.id === openSection);

  return (
    <section className="o-more">
      <div className="o-wrap">
        <div className="o-more-heading">
          <div>
            <Tag>More Information</Tag>
            <h2 className="o-section-title dark">Explore care details.</h2>
          </div>
          <p>Open only the information you need.</p>
        </div>

        <div className="o-more-buttons" role="tablist" aria-label="More orthopaedic information">
          {sections.map((section) => {
            const active = openSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                className={active ? "active" : ""}
                onClick={() => setOpenSection(active ? null : section.id)}
                aria-expanded={active}
              >
                <span>{section.label}</span>
                <strong>{active ? "−" : "+"}</strong>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div className="o-more-panel" key={selected.id}>
          {selected.content}
        </div>
      )}
    </section>
  );
}

// ── Page root ──────────────────────────────────────────────────────────────
export default function OrthopaedicsPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800;9..40,900&display=swap" rel="stylesheet" />

      <main className="o-page">
        <Hero />
        <DoctorsCTA />
        <Services />
        <Conditions />
        <FAQ />
        <MoreInformation />
        <ContactFooter />
      </main>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── Base ── */
        .o-page {
          width: 100%; overflow-x: hidden;
          background: ${C.tealDeep};
          color: ${C.bodyDark};
          font-family: ${C.fB};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .o-wrap {
          width: min(1220px, calc(100% - 40px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .o-section {
          position: relative;
          padding: 92px 0;
          overflow: hidden;
        }

        .o-core-section { padding: 72px 0; }

        .o-card-number {
          display: block;
          margin-bottom: 9px;
          color: ${C.gold};
          font-family: ${C.fD};
          font-size: 18px;
        }

        .o-service-grid-core {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin-top: 32px;
        }

        .o-service-grid-core > div,
        .o-service-grid-core .o-service-card { height: 100%; }


        .o-services-toggle-wrap {
          display: flex;
          justify-content: center;
          margin-top: 26px;
        }

        .o-services-toggle {
          min-height: 48px;
          padding: 0 24px;
          border: 0;
          border-radius: 999px;
          background: ${C.teal};
          color: ${C.white};
          font-family: ${C.fB};
          font-size: 13px;
          font-weight: 900;
          cursor: pointer;
          box-shadow: 0 14px 32px rgba(13,129,130,.2);
        }

        .o-check-list-compact {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin-top: 30px;
        }

        .o-more {
          position: relative;
          padding: 52px 0;
          background: linear-gradient(180deg, #ffffff, ${C.offWhite});
          border-top: 1px solid ${C.border};
        }

        .o-more-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 24px;
        }

        .o-more-heading .o-tag { margin-bottom: 10px; }
        .o-more-heading .o-section-title { font-size: clamp(30px, 3vw, 44px); }
        .o-more-heading > p {
          margin: 0 0 5px;
          color: ${C.bodyMid};
          font-size: 14px;
          font-weight: 700;
        }

        .o-more-buttons {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .o-more-buttons button {
          min-height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 0 20px;
          border: 1px solid ${C.border};
          border-radius: 16px;
          background: rgba(255,255,255,.84);
          color: ${C.tealDeep};
          font-family: ${C.fB};
          font-size: 13px;
          font-weight: 900;
          text-align: left;
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(13,129,130,.07);
          transition: .22s ease;
        }

        .o-more-buttons button:hover,
        .o-more-buttons button.active {
          border-color: ${C.teal};
          background: ${C.teal};
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 16px 36px rgba(13,129,130,.18);
        }

        .o-more-buttons button strong {
          color: ${C.gold};
          font-size: 20px;
          line-height: 1;
        }

        .o-more-panel {
          margin-top: 32px;
          border-top: 1px solid ${C.border};
          animation: oDetailReveal .32s ease both;
        }

        .o-more-panel > .o-section,
        .o-more-panel > .o-gallery-strip { margin: 0; }

        .o-more-panel .o-detail-section,
        .o-more-panel .o-section {
          padding-top: 64px;
          padding-bottom: 64px;
        }

        @keyframes oDetailReveal {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .o-section-light {
          background:
            radial-gradient(circle at 8% 10%, rgba(13,129,130,.07), transparent 30%),
            linear-gradient(180deg, #ffffff 0%, ${C.offWhite} 100%);
        }

        .o-section-dark {
          background:
            radial-gradient(circle at 90% 8%, rgba(13,129,130,.18), transparent 32%),
            linear-gradient(135deg, ${C.tealDeep} 0%, ${C.tealDark} 100%);
        }

        /* ── Tags ── */
        .o-tag {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 7px 16px; margin-bottom: 18px; border-radius: 999px;
          background: rgba(13,129,130,.12); border: 1px solid rgba(13,129,130,.3);
          color: ${C.gold}; font-size: 11px; font-weight: 900;
          letter-spacing: .12em; text-transform: uppercase;
        }
        .o-tag-dark {
          background: rgba(255,255,255,.1); border-color: rgba(255,255,255,.18);
          color: ${C.goldPale};
        }
        .o-tag-dot {
          width: 6px; height: 6px; border-radius: 50%; background: currentColor;
          flex: 0 0 auto;
        }

        /* ── Typography ── */
        .o-section-title {
          font-family: ${C.fD};
          font-size: clamp(34px, 4vw, 60px);
          line-height: 1.04; letter-spacing: -.035em; font-weight: 400;
        }
        .o-section-title.dark { color: ${C.tealDeep}; }
        .o-section-title.light { color: ${C.white}; }
        .o-section-title em { color: ${C.teal}; font-style: italic; }
        .o-section-title.light em { color: ${C.goldPale}; }

        .o-section-copy { margin-top: 14px; max-width: 680px; font-size: 16px; line-height: 1.82; }
        .o-section-copy.light { color: rgba(255,255,255,.72); }
        .o-section-copy.dark { color: ${C.bodyMid}; }

        /* ── Hero ── */
        .o-grid-bg {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%);
          animation: oGridMove 18s linear infinite;
          pointer-events: none;
        }

        .o-hero {
          position: relative; min-height: 90svh; display: flex; align-items: center;
          overflow: hidden; isolation: isolate;
          background:
            radial-gradient(circle at 80% 20%, rgba(13,129,130,.22), transparent 30%),
            linear-gradient(135deg, ${C.tealDeep} 0%, ${C.tealDark} 48%, #0D8182 100%);
        }

        .o-hero-wrap { padding: 80px 0; }

        .o-hero-layout {
          display: grid;
          grid-template-columns: minmax(0, .95fr) minmax(360px, 1.05fr);
          gap: 64px; align-items: center;
        }

        .o-orb {
          position: absolute; border-radius: 50%; pointer-events: none;
          filter: blur(2px);
          animation: oOrb 8s ease-in-out infinite alternate;
        }
        .o-orb-one {
          width: 540px; height: 540px; right: -160px; top: 4%;
          background: radial-gradient(circle, rgba(13,129,130,.23), transparent 66%);
        }
        .o-orb-two {
          width: 360px; height: 360px; left: -130px; bottom: -90px;
          background: radial-gradient(circle, rgba(13,129,130,.16), transparent 62%);
          animation-delay: -2s;
        }

     .o-hero-title {
  max-width: 660px;
  color: ${C.white};
  font-family: ${C.fD};
  font-size: clamp(38px, 5vw, 64px);
  line-height: 1.04;
  letter-spacing: -.035em;
  font-weight: 400;
  text-shadow: 0 18px 42px rgba(0,0,0,.22);
}
        .o-hero-title em { color: ${C.goldPale}; font-style: italic; }

        .o-hero-copy {
          max-width: 620px; margin-top: 22px;
          color: rgba(255,255,255,.83); font-size: 17px; line-height: 1.88;
        }

        .o-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }

        .o-btn {
          display: inline-flex; align-items: center; justify-content: center;
          gap: 9px; min-height: 54px; padding: 0 28px; border-radius: 999px;
          font-size: 14px; font-weight: 900; text-decoration: none;
          transition: transform .24s ease, box-shadow .24s ease, background .24s ease;
          will-change: transform;
        }
        .o-btn:hover { transform: translateY(-3px); }
        .o-btn-light {
          background: ${C.white}; color: ${C.tealDeep};
          box-shadow: 0 18px 44px rgba(0,0,0,.18);
        }
        .o-btn-light:hover { box-shadow: 0 26px 56px rgba(0,0,0,.24); }
        .o-btn-outline {
          border: 1px solid rgba(255,255,255,.22);
          background: rgba(255,255,255,.1); color: ${C.white};
        }
        .o-btn-outline:hover { background: rgba(255,255,255,.18); }

        .o-hero-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
        .o-hero-pills span {
          padding: 8px 14px; border-radius: 999px;
          background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.15);
          color: rgba(255,255,255,.82); font-size: 12px; font-weight: 800;
          animation: oPillGlow 4s ease-in-out infinite;
        }

        /* ── Hero image card ── */
        .o-hero-img-card {
          position: relative; border-radius: 40px; overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,.36);
          animation: oFloat 6s ease-in-out infinite;
          border: 1px solid rgba(255,255,255,.14);
        }
        .o-hero-img {
          width: 100%; height: 480px; object-fit: cover; object-position: center top; display: block;
          transition: transform .6s ease;
        }
        .o-hero-img-card:hover .o-hero-img { transform: scale(1.025); }

        .o-hero-video {
          background: #075f63;
          object-fit: cover;
          object-position: center;
        }
        .o-hero-img-overlay {
          position: absolute; bottom: 72px; left: 20px; right: 20px;
          display: grid; grid-template-columns: 1fr 1fr; gap: 12px; z-index: 3;
        }
        .o-hero-badge {
          padding: 14px 18px; border-radius: 20px;
          background: rgba(3,56,61,.82); border: 1px solid rgba(255,255,255,.14);
          backdrop-filter: blur(14px);
        }
        .o-hero-badge strong { display: block; color: ${C.goldPale}; font-family: ${C.fD}; font-size: 28px; font-weight: 400; }
        .o-hero-badge span { display: block; margin-top: 4px; color: rgba(255,255,255,.72); font-size: 12px; font-weight: 700; }
        .o-hero-img-label {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 16px 20px;
          background: linear-gradient(to top, rgba(3,56,61,.9), transparent);
          z-index: 3;
        }
        .o-hero-img-label span { display: block; color: ${C.goldPale}; font-size: 11px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; margin-bottom: 4px; }
        .o-hero-img-label strong { display: block; color: ${C.white}; font-family: ${C.fD}; font-size: 26px; font-weight: 400; }

        /* ── Overview ── */
        .o-overview-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
        }
        .o-large-copy {
          margin-top: 20px; padding: 32px; border-radius: 28px;
          background: ${C.white}; border: 1px solid ${C.border};
          color: ${C.bodyDark}; font-size: 17px; line-height: 1.9;
          box-shadow: 0 18px 48px rgba(13,129,130,.09);
        }
        .o-overview-img-wrap {
          position: relative; border-radius: 36px; overflow: hidden;
          box-shadow: 0 28px 72px rgba(13,129,130,.18);
        }
        .o-overview-img { width: 100%; height: 480px; object-fit: cover; object-position: center top; display: block; transition: transform .6s ease; }
        .o-overview-img-wrap:hover .o-overview-img { transform: scale(1.04); }
        .o-overview-bone-deco {
          position: absolute; bottom: 18px; right: 18px; z-index: 2; pointer-events: none;
        }

        /* ── Conditions ── */
        .o-condition-layout {
          display: grid; grid-template-columns: .44fr .56fr;
          gap: 28px; margin-top: 44px; align-items: stretch;
        }
        .o-condition-list { display: grid; gap: 10px; }
        .o-condition-tab {
          display: flex; align-items: center; gap: 14px;
          min-height: 58px; padding: 14px 18px;
          border: 1px solid rgba(255,255,255,.12); border-radius: 18px;
          background: rgba(255,255,255,.07); color: rgba(255,255,255,.72);
          font-size: 14px; font-weight: 900; text-align: left;
          cursor: pointer;
          transition: background .22s ease, color .22s ease, transform .22s ease, box-shadow .22s ease;
          will-change: transform;
        }
        .o-ctab-num {
          font-family: ${C.fD}; color: ${C.goldPale}; font-size: 22px; font-weight: 400;
          flex: 0 0 auto;
        }
        .o-condition-tab:hover, .o-condition-tab.active {
          background: linear-gradient(135deg, ${C.tealMid}, ${C.teal});
          color: ${C.white}; transform: translateX(5px);
          box-shadow: 0 16px 38px rgba(0,0,0,.22);
        }
        .o-condition-detail {
          height: 100%;
          min-height: 0;
          padding: 24px;
          border-radius: 34px;
          background:
            radial-gradient(circle at 90% 0%, rgba(13,129,130,.22), transparent 34%),
            rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 30px 80px rgba(0,0,0,.22);
          backdrop-filter: blur(18px);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .o-condition-detail-grid {
          display: grid;
          grid-template-columns: minmax(0, .58fr) minmax(240px, .42fr);
          gap: 20px;
          align-items: stretch;
        }
        .o-condition-content {
          padding: 18px;
          border-radius: 24px;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.1);
        }
        .o-cd-eyebrow {
          display: block;
          margin-bottom: 12px;
          color: ${C.goldPale};
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .13em;
          text-transform: uppercase;
        }
        .o-condition-detail h3 {
          margin: 0 0 14px;
          color: ${C.white};
          font-family: ${C.fD};
          font-size: clamp(28px, 3.2vw, 46px);
          line-height: 1.06;
          font-weight: 400;
        }
        .o-condition-detail p {
          margin: 0;
          color: rgba(255,255,255,.76);
          font-size: 15.5px;
          line-height: 1.78;
        }
        .o-condition-flow {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-top: 22px;
        }
        .o-condition-flow-item {
          padding: 13px 14px;
          border-radius: 16px;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.1);
          transition: transform .22s ease, background .22s ease;
        }
        .o-condition-flow-item:hover {
          transform: translateY(-3px);
          background: rgba(255,255,255,.13);
        }
        .o-condition-flow-item strong {
          display: block;
          margin-bottom: 4px;
          color: ${C.goldPale};
          font-family: ${C.fD};
          font-size: 20px;
          font-weight: 400;
        }
        .o-condition-flow-item span {
          color: rgba(255,255,255,.78);
          font-size: 11px;
          font-weight: 800;
          line-height: 1.35;
        }
        .o-condition-image-card {
          position: relative;
          overflow: hidden;
          min-height: 315px;
          border-radius: 26px;
          border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 20px 54px rgba(0,0,0,.22);
        }
        .o-condition-image-card img {
          width: 100%;
          height: 100%;
          min-height: 315px;
          object-fit: cover;
          object-position: center top;
          display: block;
          transition: transform .65s ease;
        }
        .o-condition-image-card:hover img {
          transform: scale(1.05);
        }
        .o-condition-image-overlay {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 52px 18px 18px;
          background: linear-gradient(to top, rgba(3,56,61,.92), transparent);
        }
        .o-condition-image-overlay span {
          display: block;
          margin-bottom: 5px;
          color: ${C.goldPale};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .11em;
          text-transform: uppercase;
        }
        .o-condition-image-overlay strong {
          color: ${C.white};
          font-family: ${C.fD};
          font-size: 22px;
          font-weight: 400;
          line-height: 1.1;
        }
        .o-condition-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 16px 18px;
          border-radius: 22px;
          background: linear-gradient(135deg, rgba(10,122,132,.55), rgba(13,129,130,.35));
          border: 1px solid rgba(255,255,255,.12);
        }
        .o-condition-bottom div {
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255,255,255,.78);
          font-size: 12px;
          font-weight: 800;
        }
        .o-condition-bottom a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 42px;
          padding: 0 18px;
          border-radius: 999px;
          background: ${C.white};
          color: ${C.tealDeep};
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
          white-space: nowrap;
          transition: transform .22s ease, box-shadow .22s ease;
        }
        .o-condition-bottom a:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 32px rgba(0,0,0,.18);
        }

        /* ── Symptoms & Services ── */
        .o-two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        .o-check-list { display: grid; gap: 10px; margin-top: 26px; }
        .o-check-item {
          display: flex; gap: 13px; padding: 16px 18px; border-radius: 18px;
          background: ${C.white}; border: 1px solid ${C.border};
          box-shadow: 0 10px 28px rgba(13,129,130,.06);
          transition: transform .24s ease, box-shadow .24s ease;
        }
        .o-check-item:hover { transform: translateX(5px); box-shadow: 0 16px 38px rgba(13,129,130,.1); }
        .o-ci-dot {
          width: 8px; height: 8px; margin-top: 8px; border-radius: 50%;
          background: ${C.teal}; box-shadow: 0 0 0 7px rgba(13,129,130,.08);
          flex: 0 0 auto;
        }
        .o-check-item p { color: ${C.bodyDark}; font-size: 14px; line-height: 1.65; }
        .o-service-grid { display: grid; gap: 12px; margin-top: 26px; }
        .o-service-card {
          padding: 18px 20px; border-radius: 20px;
          background: linear-gradient(135deg, ${C.tealDeep}, ${C.teal});
          border: 1px solid rgba(255,255,255,.12);
          box-shadow: 0 14px 36px rgba(13,129,130,.14);
          transition: transform .24s ease, box-shadow .24s ease;
        }
        .o-service-card:hover { transform: translateY(-5px); box-shadow: 0 24px 56px rgba(13,129,130,.2); }
        .o-service-card h3 { margin: 0 0 7px; color: ${C.white}; font-size: 15px; line-height: 1.35; }
        .o-service-card p { margin: 0; color: rgba(255,255,255,.72); font-size: 13px; line-height: 1.65; }

        /* ── Diagnostics ── */
        .o-diag-section {
          background:
            radial-gradient(circle at 80% 50%, rgba(13,129,130,.2), transparent 30%),
            linear-gradient(135deg, #0D8182, ${C.tealDeep});
        }
        .o-diagnostic-layout {
          display: grid; grid-template-columns: .9fr 1.1fr; gap: 52px; align-items: center;
        }
        .o-diag-img-wrap {
          margin-top: 28px; border-radius: 26px; overflow: hidden;
          box-shadow: 0 20px 56px rgba(0,0,0,.28);
        }
        .o-diag-img { width: 100%; height: 220px; object-fit: cover; object-position: center top; display: block; transition: transform .6s ease; }
        .o-diag-img-wrap:hover .o-diag-img { transform: scale(1.05); }
        .o-diagnostic-card {
          display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
          padding: 28px; border-radius: 34px;
          background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 28px 78px rgba(0,0,0,.24); backdrop-filter: blur(18px);
        }
        .o-diag-item {
          display: flex; align-items: center; gap: 12px; padding: 18px;
          border-radius: 18px; background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.1);
          transition: background .22s ease, transform .22s ease;
        }
        .o-diag-item:hover { background: rgba(255,255,255,.14); transform: translateY(-2px); }
        .o-diag-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: ${C.goldPale}; box-shadow: 0 0 0 7px rgba(255,255,255,.12);
          flex: 0 0 auto;
        }
        .o-diag-item strong { color: rgba(255,255,255,.84); font-size: 14px; }

        /* ── Knee ── */
        .o-knee-section {
          background:
            radial-gradient(circle at 8% 10%, rgba(13,129,130,.09), transparent 28%),
            linear-gradient(180deg, #ffffff, #eef8f8);
        }
        .o-knee-trust {
          display: grid; grid-template-columns: repeat(5, 1fr);
          gap: 10px; margin: 34px 0 52px;
        }
        .o-knee-trust span {
          padding: 15px; border-radius: 18px;
          background: ${C.white}; border: 1px solid ${C.border};
          color: ${C.tealDeep}; font-size: 12px; line-height: 1.5;
          font-weight: 900; text-align: center;
          box-shadow: 0 12px 28px rgba(13,129,130,.07);
          transition: transform .22s ease, box-shadow .22s ease;
        }
        .o-knee-trust span:hover { transform: translateY(-3px); box-shadow: 0 18px 38px rgba(13,129,130,.12); }

        .o-knee-intro {
          display: grid; grid-template-columns: 1fr 1fr; gap: 36px;
          align-items: center; margin-bottom: 56px;
        }
        .o-knee-intro-text {
          padding: 34px; border-radius: 28px;
          background: ${C.white}; border: 1px solid ${C.border};
          box-shadow: 0 18px 50px rgba(13,129,130,.1);
        }
        .o-knee-intro-text h3 {
          color: ${C.tealDeep}; font-family: ${C.fD};
          font-size: clamp(26px, 2.5vw, 36px); font-weight: 400; line-height: 1.12;
          margin-bottom: 14px;
        }
        .o-knee-intro-text p { color: ${C.bodyMid}; font-size: 15px; line-height: 1.82; }
        .o-knee-intro-img-wrap {
          border-radius: 32px; overflow: hidden;
          box-shadow: 0 24px 64px rgba(13,129,130,.16);
        }
        .o-knee-intro-img { width: 100%; height: 340px; object-fit: cover; object-position: center top; display: block; transition: transform .6s ease; }
        .o-knee-intro-img-wrap:hover .o-knee-intro-img { transform: scale(1.04); }

        .o-knee-cards-heading {
          color: ${C.tealDeep}; font-family: ${C.fD};
          font-size: clamp(28px, 3vw, 42px); font-weight: 400;
          margin-bottom: 24px;
        }
        .o-knee-cards {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px;
        }
        .o-knee-card {
          border-radius: 26px; overflow: hidden;
          background: ${C.white}; border: 1px solid ${C.border};
          box-shadow: 0 16px 42px rgba(13,129,130,.1);
          transition: transform .28s cubic-bezier(.16,1,.3,1), box-shadow .28s ease;
          will-change: transform;
        }
        .o-knee-card:hover { transform: translateY(-8px) scale(1.01); box-shadow: 0 28px 64px rgba(13,129,130,.18); }
        .o-knee-card-img-wrap { position: relative; overflow: hidden; }
        .o-knee-card-img { width: 100%; height: 190px; object-fit: cover; object-position: center top; display: block; transition: transform .6s ease; }
        .o-knee-card:hover .o-knee-card-img { transform: scale(1.07); }
        .o-knee-card-stat {
          position: absolute; top: 12px; right: 12px;
          padding: 10px 14px; border-radius: 14px;
          background: rgba(3,56,61,.84); border: 1px solid rgba(255,255,255,.14);
          backdrop-filter: blur(12px); text-align: center;
        }
        .o-knee-card-stat strong { display: block; color: ${C.goldPale}; font-family: ${C.fD}; font-size: 20px; font-weight: 400; }
        .o-knee-card-stat span { display: block; color: rgba(255,255,255,.7); font-size: 10px; font-weight: 700; margin-top: 2px; }
        .o-knee-card-body { padding: 20px; }
        .o-knee-card-eyebrow { display: block; color: ${C.gold}; font-size: 10px; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; margin-bottom: 6px; }
        .o-knee-card-body h4 { color: ${C.tealDeep}; font-family: ${C.fD}; font-size: 19px; font-weight: 400; line-height: 1.18; margin-bottom: 10px; }
        .o-knee-card-body p { color: ${C.bodyMid}; font-size: 13px; line-height: 1.72; }

        /* ── Gallery strip ── */
        .o-gallery-strip {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 0;
          overflow: hidden;
        }
        .o-gallery-item { position: relative; overflow: hidden; height: 280px; }
        .o-gallery-item img {
          width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block;
          transition: transform .6s cubic-bezier(.16,1,.3,1), filter .4s ease;
          filter: brightness(.88) saturate(.9);
        }
        .o-gallery-item:hover img { transform: scale(1.08); filter: brightness(1) saturate(1.1); }
        .o-gallery-item::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(3,56,61,.62), transparent 54%);
          pointer-events: none;
        }
        .o-gallery-item span {
          position: absolute;
          left: 16px;
          bottom: 16px;
          z-index: 2;
          padding: 7px 12px;
          border-radius: 999px;
          background: rgba(255,255,255,.16);
          border: 1px solid rgba(255,255,255,.22);
          color: #fff;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .1em;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }

        /* ── Journey ── */
        .o-journey-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 38px; }
        .o-journey-card {
          position: relative; min-height: 220px; padding: 26px 22px; border-radius: 26px;
          background: ${C.white}; border: 1px solid ${C.border};
          box-shadow: 0 16px 40px rgba(13,129,130,.08);
          transition: transform .26s ease, box-shadow .26s ease;
          overflow: hidden;
        }
        .o-journey-card:hover { transform: translateY(-7px); box-shadow: 0 26px 56px rgba(13,129,130,.14); }
        .o-journey-bone-deco { position: absolute; bottom: 10px; right: 10px; z-index: 0; }
        .o-journey-num {
          display: block; position: relative; z-index: 1;
          color: ${C.gold}; font-family: ${C.fD}; font-size: 34px; font-weight: 400; margin-bottom: 14px;
        }
        .o-journey-card p { position: relative; z-index: 1; color: ${C.bodyDark}; font-size: 14px; line-height: 1.76; }

        /* ── FAQ ── */
        .o-faq-list { display: grid; gap: 12px; margin-top: 34px; }
        .o-faq-item {
          overflow: hidden; border-radius: 22px;
          background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12);
          transition: background .22s ease;
        }
        .o-faq-item:hover { background: rgba(255,255,255,.12); }
        .o-faq-item button {
          width: 100%; display: flex; justify-content: space-between; gap: 18px;
          padding: 20px 24px; border: 0; background: transparent;
          color: ${C.white}; text-align: left; font-size: 15px; font-weight: 900;
          cursor: pointer; font-family: ${C.fB};
        }
        .o-faq-item button strong { color: ${C.goldPale}; font-size: 24px; line-height: 1; flex: 0 0 auto; }
        .o-faq-item p { margin: 0; padding: 0 24px 22px; color: rgba(255,255,255,.72); font-size: 14px; line-height: 1.8; }

        /* ── CTA ── */
        .o-cta-section {
          background: linear-gradient(135deg, ${C.tealDark}, ${C.teal});
        }
        .o-cta-card {
          display: grid; grid-template-columns: 1fr .68fr; gap: 44px; align-items: center;
          padding: 48px; border-radius: 42px;
          background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 34px 90px rgba(0,0,0,.22); backdrop-filter: blur(18px);
        }
       .o-doctor-card {
          display: flex;
          gap: 28px;
          align-items: center;
          padding: 34px;
          border-radius: 34px;
          background:
            radial-gradient(circle at 18% 18%, rgba(255,255,255,.22), transparent 34%),
            ${C.white};
          border: 2px solid rgba(255,255,255,.65);
          box-shadow:
            0 28px 74px rgba(0,0,0,.2),
            inset 0 0 0 1px rgba(255,255,255,.6);
          transition: transform .24s ease, box-shadow .24s ease;
        }
        .o-doctor-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 30px 70px rgba(0,0,0,.18);
        }
        .o-doctor-img-wrap {
          width: clamp(150px, 14vw, 190px);
          height: clamp(150px, 14vw, 190px);
          border-radius: 8px;
          overflow: hidden;
          border: 5px solid ${C.goldPale};
          flex: 0 0 clamp(120px, 12vw, 160px);
          box-shadow:
            0 18px 42px rgba(0,0,0,.22),
            0 0 0 10px rgba(255,255,255,.14);
          background: ${C.white};
        }
        .o-doctor-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          object-position: center top;
          display: block;
          transform: scale(1.02);
        
          border-radius: 0;
        }
        .o-doctor-info {
          flex: 1;
          min-width: 0;
        }
        .o-doctor-info span { display: block; margin-bottom: 6px; color: ${C.gold}; font-size: 11px; font-weight: 900; letter-spacing: .11em; text-transform: uppercase; }
        .o-doctor-info h3 { margin: 0 0 5px; color: ${C.tealDeep}; font-family: ${C.fD}; font-size: 26px; font-weight: 400; }
        .o-doctor-info p { margin: 0 0 16px; color: ${C.bodyMid}; font-weight: 800; font-size: 14px; }
        .o-doctor-info a {
          display: inline-flex; align-items: center; gap: 8px;
          min-height: 42px; padding: 0 18px; border-radius: 999px;
          background: ${C.teal}; color: ${C.white}; text-decoration: none;
          font-size: 13px; font-weight: 900;
          transition: transform .22s ease, background .22s ease;
        }
        .o-doctor-info a:hover { background: ${C.tealMid}; transform: translateY(-2px); }

        /* ── Footer ── */
        .o-main-footer {
          position: relative; overflow: hidden; padding: 70px 24px 34px;
          background: #044b51; font-family: ${C.fB};
        }
        .o-main-footer::before {
          content: ""; position: absolute; top: -210px; right: -150px;
          width: 470px; height: 470px; border: 1px solid rgba(255,255,255,.07);
          border-radius: 50%; pointer-events: none;
        }
        .o-footer-container, .o-legal-container {
          position: relative; z-index: 1;
          width: min(1120px, calc(100% - 40px)); margin: 0 auto;
        }
        .o-footer-top {
          display: grid; grid-template-columns: 1.1fr 2fr; gap: 70px; padding-bottom: 46px;
        }
        .o-footer-brand h3 { margin: 0 0 13px; color: #ffffff; font-family: ${C.fD}; font-size: 31px; font-weight: 400; }
        .o-footer-brand p { max-width: 330px; margin: 0; color: rgba(255,255,255,.54); font-size: 11px; line-height: 1.75; }
        .o-footer-columns { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 30px; }
        .o-footer-column h4 { margin: 0 0 17px; color: #ffffff; font-size: 11px; font-weight: 700; }
        .o-footer-links { display: grid; gap: 10px; }
        .o-footer-links a { color: rgba(255,255,255,.5); font-size: 10px; text-decoration: none; transition: color .18s ease, transform .18s ease; }
        .o-footer-links a:hover { color: #d7b56d; transform: translateX(3px); }
        .o-footer-bottom {
          display: flex; align-items: center; justify-content: space-between;
          gap: 25px; padding-top: 25px; border-top: 1px solid rgba(255,255,255,.1);
        }
        .o-social { display: flex; gap: 9px; }
        .o-social a {
          display: inline-flex; align-items: center; justify-content: center;
          width: 37px; height: 37px; border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%; color: rgba(255,255,255,.65); font-size: 10px; font-weight: 700;
          text-decoration: none; transition: transform .18s ease, background .18s ease, color .18s ease;
        }
        .o-social a:hover { transform: translateY(-2px); background: #d7b56d; color: #044b51; }
        .o-footer-bottom p { margin: 0; color: rgba(255,255,255,.38); font-size: 9px; }
        .o-legal-footer { padding: 18px 24px 76px; background: #033b40; font-family: ${C.fB}; }
        .o-legal-container p { max-width: 850px; margin: 0 0 11px; color: rgba(255,255,255,.3); font-size: 8.5px; line-height: 1.65; }
        .o-legal-links { display: flex; flex-wrap: wrap; gap: 14px; }
        .o-legal-links a { color: rgba(255,255,255,.36); font-size: 8.5px; text-decoration: none; }
        .o-legal-links a:hover { color: #d7b56d; }

        /* ── Keyframes ── */
        @keyframes oGridMove {
          from { background-position: 0 0; }
          to { background-position: 112px 112px; }

        }
          .o-hero-title {
  font-size: clamp(32px, 9vw, 44px);
  line-height: 1.08;
}
        @keyframes oOrb {
          from { transform: translate3d(0,0,0) scale(1); }
          to { transform: translate3d(-18px,22px,0) scale(1.06); }
        }
        @keyframes oFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes oPillGlow {
          0%, 100% { box-shadow: 0 0 0 rgba(255,255,255,0); }
          50% { box-shadow: 0 0 22px rgba(255,255,255,.16); }
        }

        /* ── Responsive 1100px ── */
        @media (max-width: 1100px) {
          .o-hero-layout, .o-overview-grid, .o-condition-layout,
          .o-two-col, .o-diagnostic-layout, .o-knee-intro, .o-cta-card {
            grid-template-columns: 1fr;
          }
          .o-hero-img { height: 420px; }
          .o-knee-trust { grid-template-columns: repeat(3, 1fr); }
          .o-knee-cards { grid-template-columns: repeat(2, 1fr); }
          .o-journey-grid { grid-template-columns: repeat(2, 1fr); }
          .o-gallery-strip { grid-template-columns: repeat(2, 1fr); }
          .o-gallery-item { height: 220px; }
          .o-footer-top { grid-template-columns: 1fr; gap: 34px; }
          .o-footer-columns { grid-template-columns: repeat(2, minmax(0,1fr)); }
          .o-condition-detail { min-height: auto; }
          .o-condition-detail-grid { grid-template-columns: 1fr; }
          .o-condition-image-card, .o-condition-image-card img { min-height: 280px; }
          .o-doctor-card { gap: 24px; padding: 30px; }
          .o-doctor-img-wrap { width: 140px; height: 175px; flex-basis: 140px; }
        }

        /* ── Responsive 768px ── */
        @media (max-width: 768px) {
          .o-section { padding: 66px 0; }
          .o-wrap { width: calc(100% - 30px); }
          .o-hero { min-height: auto; }
          .o-hero-wrap { padding: 52px 0 68px; }
          .o-hero-title { font-size: clamp(40px, 11vw, 56px); line-height: 1; }
          .o-hero-copy { font-size: 15px; line-height: 1.78; }
          .o-hero-img { height: 360px; }
          .o-hero-img-overlay { grid-template-columns: 1fr; }
          .o-section-title { font-size: clamp(30px, 9vw, 44px); }
          .o-overview-img { height: 360px; }
          .o-large-copy { padding: 22px; font-size: 15px; }
          .o-diagnostic-card { grid-template-columns: 1fr; }
          .o-knee-trust { grid-template-columns: repeat(2, 1fr); }
          .o-knee-cards { grid-template-columns: 1fr 1fr; }
          .o-gallery-strip { grid-template-columns: repeat(2, 1fr); }
          .o-gallery-item { height: 180px; }
          .o-journey-grid { grid-template-columns: 1fr; }
          .o-cta-card { grid-template-columns: 1fr; padding: 32px 22px; border-radius: 30px; }
          .o-footer-bottom { flex-direction: column; align-items: flex-start; }
          .o-doctor-card {
            flex-direction: column;
            text-align: center;
            align-items: center;
            gap: 22px;
            padding: 30px 22px;
          }
          .o-doctor-img-wrap {
            width: 150px;
            height: 150px;
            flex-basis: auto;
            border-radius: 18px;
          }
          .o-doctor-info { width: 100%; }
          .o-doctor-info a { width: 100%; justify-content: center; }
          .o-condition-flow { grid-template-columns: 1fr 1fr; }
          .o-condition-bottom { align-items: flex-start; flex-direction: column; }
          .o-condition-bottom a { width: 100%; justify-content: center; }
        }

        /* ── Responsive 560px ── */
        @media (max-width: 560px) {
          .o-hero-actions { flex-direction: column; }
          .o-btn { width: 100%; }
          .o-knee-cards { grid-template-columns: 1fr; }
          .o-knee-trust { grid-template-columns: 1fr 1fr; }
          .o-gallery-strip { grid-template-columns: 1fr 1fr; }
          .o-gallery-item { height: 150px; }
          .o-condition-detail { padding: 18px; border-radius: 26px; }
          .o-condition-content { padding: 16px; }
          .o-condition-flow { grid-template-columns: 1fr; }
          .o-condition-image-card, .o-condition-image-card img { min-height: 230px; }
          .o-footer-columns { grid-template-columns: 1fr; gap: 22px; }
          .o-main-footer { padding: 54px 20px 28px; }
          .o-footer-container, .o-legal-container { width: 100%; }
          .o-legal-footer { padding: 18px 20px 56px; }
        }


        /* ── Responsive 480px ── */
        @media (max-width: 480px) {
          .o-doctor-card {
            padding: 26px 18px;
            border-radius: 28px;
          }

          .o-doctor-img-wrap {
            width: 132px;
            height: 132px;
            border-width: 4px;
            border-radius: 16px;
          }

          .o-doctor-img {
            transform: scale(1.04);
          }
        }

        /* ── Low-scroll layout refinements ── */
        .o-condition-layout {
          grid-template-columns: 1fr;
          gap: 18px;
          margin-top: 30px;
        }

        .o-condition-list {
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 8px;
        }

        .o-condition-tab {
          min-height: 126px;
          padding: 12px;
          align-items: flex-start;
          border-radius: 14px;
          font-size: 12px;
          line-height: 1.35;
          cursor: default;
        }

        .o-condition-tab:hover { transform: translateY(-2px); }

        .o-condition-card-copy {
          display: grid;
          gap: 7px;
          min-width: 0;
        }

        .o-condition-card-copy strong {
          color: #fff;
          font-family: ${C.fD};
          font-size: 17px;
          font-weight: 400;
          line-height: 1.18;
        }

        .o-condition-card-copy small {
          color: rgba(255,255,255,.66);
          font-size: 11px;
          font-weight: 600;
          line-height: 1.48;
        }

        .o-condition-detail-grid {
          grid-template-columns: minmax(0, .7fr) minmax(220px, .3fr);
        }

        .o-condition-image-card,
        .o-condition-image-card img { min-height: 230px; }

        .o-faq-list {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: start;
        }

        @media (max-width: 980px) {
          .o-service-grid-core { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .o-condition-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .o-more-buttons { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .o-faq-list { grid-template-columns: 1fr; }
        }

        @media (max-width: 768px) {
          .o-core-section { padding: 48px 0; }
          .o-cta-section { padding-top: 46px; padding-bottom: 46px; }
          .o-more { padding: 40px 0; }
          .o-more-heading { display: block; margin-bottom: 18px; }
          .o-more-heading > p { margin-top: 8px; }
          .o-more-buttons { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
          .o-more-buttons button {
            min-height: 54px;
            padding: 0 13px;
            border-radius: 13px;
            font-size: 11.5px;
          }
          .o-more-panel { margin-top: 22px; }
          .o-more-panel .o-detail-section,
          .o-more-panel .o-section { padding-top: 46px; padding-bottom: 46px; }
          .o-service-grid-core {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }
          .o-service-card { padding: 16px; border-radius: 16px; }
          .o-service-card h3 { font-size: 14px; }
          .services-collapsed .o-service-card p {
            display: none;
          }

          .services-expanded .o-service-card p {
            display: block;
            overflow: visible;
            font-size: 12.5px;
            line-height: 1.55;
          }

          .services-collapsed .o-service-card {
            min-height: 126px;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          .o-services-toggle-wrap { margin-top: 18px; }
          .o-services-toggle {
            width: 100%;
            min-height: 46px;
            font-size: 12.5px;
          }
          .o-condition-list {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            padding-bottom: 3px;
          }
          .o-condition-list::-webkit-scrollbar { display: none; }
          .o-condition-tab {
            min-width: 190px;
            min-height: 122px;
            scroll-snap-align: start;
          }
          .o-condition-detail-grid { grid-template-columns: 1fr; }
          .o-condition-image-card { display: none; }
          .o-condition-flow { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .o-condition-bottom > div { display: none; }
          .o-check-list-compact { grid-template-columns: 1fr; }
          .o-faq-item button { padding: 17px 18px; font-size: 13px; }
          .o-faq-item p { padding: 0 18px 18px; font-size: 13px; }
        }

        @media (max-width: 420px) {
          .o-service-grid-core { grid-template-columns: 1fr 1fr; }
          .o-service-card { min-height: 138px; }
          .o-more-buttons button { min-height: 50px; font-size: 12.5px; }
          .o-more-heading .o-section-title { font-size: 30px; }
        }

        /* ── Readability refinements ── */
        .o-page { font-size: 16px; }
        .o-tag { font-size: 12px; }
        .o-section-copy,
        .o-large-copy { font-size: 17px; }
        .o-more-heading > p { font-size: 15px; }
        .o-more-buttons button { font-size: 14px; }
        .o-service-card h3 { font-size: 17px; }
        .o-service-card p { font-size: 14px; }
        .o-check-item p { font-size: 15px; }
        .o-condition-tab { font-size: 14px; }
        .o-condition-card-copy strong { font-size: 19px; }
        .o-condition-card-copy small { font-size: 13px; line-height: 1.55; }
        .o-diag-item strong { font-size: 15px; }
        .o-knee-card-eyebrow { font-size: 11px; }
        .o-knee-card-body h4 { font-size: 21px; }
        .o-knee-card-body p { font-size: 14px; }
        .o-journey-card p { font-size: 15px; }
        .o-faq-item button { font-size: 16px; }
        .o-faq-item p { font-size: 15px; }
        .o-doctor-info span { font-size: 12px; }
        .o-doctor-info p { font-size: 15px; }
        .o-doctor-info a { font-size: 14px; }

        @media (max-width: 768px) {
          .o-tag { font-size: 11px; }
          .o-section-copy,
          .o-large-copy { font-size: 15px; }
          .o-more-heading > p { font-size: 14px; }
          .o-more-buttons button { font-size: 12.5px; }
          .o-service-card h3 { font-size: 15px; }
          .o-service-card p {
            font-size: 13px;
            line-height: 1.55;
          }
          .o-condition-tab { font-size: 13px; }
          .o-condition-card-copy strong { font-size: 18px; }
          .o-condition-card-copy small { font-size: 12.5px; }
          .o-faq-item button { font-size: 14px; }
          .o-faq-item p { font-size: 13.5px; }
        }


        @media (max-width: 768px) {
          .services-collapsed .o-service-card p { display: none !important; }
          .services-expanded .o-service-card p {
            display: block !important;
            -webkit-line-clamp: unset !important;
            overflow: visible !important;
          }
        }

        /* ── Reduced motion ── */
        @media (prefers-reduced-motion: reduce) {
          .o-hero-video {
            animation: none;
          }

          *, *::before, *::after { animation: none !important; transition: none !important; }
        }

        /* ── iOS Safari overscroll fix ── */
        @supports (-webkit-touch-callout: none) {
          .o-page { -webkit-overflow-scrolling: touch; }
        }
      
        /* =========================================================
           FINAL ORTHOPAEDICS HERO — VIDEO BACKGROUND + COMPACT HEIGHT
           ========================================================= */
        .o-hero {
          position: relative !important;
          min-height: 580px !important;
          display: flex !important;
          align-items: center !important;
          overflow: hidden !important;
          isolation: isolate !important;
          background: #075F63 !important;
        }

        .o-hero-bg-video {
          position: absolute !important;
          inset: 0 !important;
          z-index: 0 !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center !important;
          pointer-events: none !important;
        }

        .o-hero-bg-overlay {
          position: absolute !important;
          inset: 0 !important;
          z-index: 1 !important;
          background:
            linear-gradient(
              90deg,
              rgba(3,56,61,.96) 0%,
              rgba(7,95,99,.86) 48%,
              rgba(7,95,99,.34) 100%
            ) !important;
          pointer-events: none !important;
        }

        .o-hero-wrap {
          position: relative !important;
          z-index: 2 !important;
          width: min(1180px, calc(100% - 48px)) !important;
          padding: 74px 0 58px !important;
        }

        .o-hero-layout-bg {
          display: block !important;
          max-width: 760px !important;
        }

        .o-hero-layout-bg > div {
          width: 100% !important;
        }

        .o-hero-title {
          max-width: 730px !important;
          font-size: clamp(44px, 5.2vw, 68px) !important;
          line-height: .98 !important;
        }

        .o-hero-title em {
          color: #D7B56D !important;
          -webkit-text-fill-color: #D7B56D !important;
        }

        .o-hero-copy {
          max-width: 610px !important;
          margin-top: 18px !important;
          font-size: 16px !important;
          line-height: 1.65 !important;
        }

        .o-hero-actions {
          margin-top: 24px !important;
        }

        .o-hero-pills {
          margin-top: 20px !important;
        }

        .o-hero-pills span {
          animation: none !important;
          background: rgba(255,255,255,.10) !important;
          border-color: rgba(255,255,255,.20) !important;
        }

        /* Old decorative hero elements / right-side media card are no longer used */
        .o-hero .o-grid-bg,
        .o-hero .o-orb,
        .o-hero > div[style*="position: absolute"] {
          display: none !important;
        }

        @media (max-width: 1024px) {
          .o-hero {
            min-height: 540px !important;
          }

          .o-hero-wrap {
            width: min(100% - 36px, 900px) !important;
            padding: 64px 0 48px !important;
          }
        }

        @media (max-width: 760px) {
          .o-hero {
            min-height: 445px !important;
            align-items: flex-start !important;
          }

          .o-hero-bg-video {
            object-position: center !important;
          }

          .o-hero-bg-overlay {
            background:
              linear-gradient(
                90deg,
                rgba(3,56,61,.95) 0%,
                rgba(7,95,99,.80) 65%,
                rgba(7,95,99,.58) 100%
              ) !important;
          }

          .o-hero-wrap {
            width: calc(100% - 24px) !important;
            padding: 42px 0 32px !important;
          }

          .o-hero-title {
            font-size: clamp(38px, 10.8vw, 47px) !important;
            line-height: 1 !important;
          }

          .o-hero-copy {
            display: -webkit-box !important;
            overflow: hidden !important;
            -webkit-box-orient: vertical !important;
            -webkit-line-clamp: 3 !important;
            margin-top: 14px !important;
            font-size: 13.5px !important;
            line-height: 1.5 !important;
          }

          .o-hero-actions {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
            margin-top: 18px !important;
          }

          .o-hero-actions .o-btn {
            width: 100% !important;
            min-height: 44px !important;
            padding: 0 10px !important;
            font-size: 10.5px !important;
            text-align: center !important;
          }

          .o-hero-pills {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 6px !important;
            margin-top: 15px !important;
          }

          .o-hero-pills span {
            padding: 6px 9px !important;
            font-size: 9px !important;
          }
        }

        @media (max-width: 390px) {
          .o-hero {
            min-height: 425px !important;
          }

          .o-hero-actions {
            grid-template-columns: 1fr !important;
          }
        }

`}</style>
    </>
  );
}
/* override missing marker */
