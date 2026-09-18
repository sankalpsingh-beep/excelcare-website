import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";

// ─── LOCAL IMAGE IMPORTS ────────────────────────────────────────────────
// Keep these images inside: src/assets/images/Specialities/cardiology/
// Rename the imported file names below only if your actual asset names are different.
import overviewImg from "../../assets/images/Specialities/cardiology/cardiology-overview.jpg";
import conditionsImg from "../../assets/images/Specialities/cardiology/cardiology-conditions.jpg";
import carePathwayImg from "../../assets/images/Specialities/cardiology/SCD.jpg";
import symptomGuideImg from "../../assets/images/Specialities/cardiology/cardiology-symptoms.jpg";
import riskCheckerBgImg from "../../assets/images/Specialities/cardiology/hero.jpg";
import diagnosticsImg from "../../assets/images/Specialities/cardiology/cardiology-diagnostics.jpg";
import doctorImg from "../../assets/images/Specialities/cardiology/cardiology-doctor.jpg";
import drSureshKrishnamurthyImage from "../../assets/images/Doctors/New folder/DrSuresh Krishnamurthy Cardiology.png";
import drDManjunathImage from "../../assets/images/Doctors/New folder/Dr Manjunath.png";
import ctaImg from "../../assets/images/Specialities/cardiology/SCD.jpg";
import heroCardiologyVideo from "../../assets/images/Specialities/Cardiology/3cc5cf54cf55a508865efc08f97a60db.mp4";

// ─── SEO ──────────────────────────────────────────────────────────────
// Lightweight, dependency-free SEO helper (no react-helmet required).
// Sets document title, meta description/OG/Twitter tags, canonical link,
// and injects JSON-LD structured data for a Cardiology medical service page.
const SEO_DATA = {
  title: "Cardiology Department | Heart & Vascular Care in Bangalore — Excelcare Hospital",
  description:
    "Comprehensive cardiology care at Excelcare Hospital, Bangalore — risk screening, ECG, echocardiography, arrhythmia and heart failure management, 24/7 emergency cardiac care, led by Dr. Suresh Krishnamurthy (35+ years experience).",
  url: typeof window !== "undefined" ? window.location.href : "https://www.excelcarehospital.com/specialities/cardiology",
  image:
    typeof window !== "undefined"
      ? `${window.location.origin}/og/cardiology-department.jpg`
      : "/og/cardiology-department.jpg",
  keywords:
    "cardiology Bangalore, cardiologist Bangalore, heart specialist, Excelcare Hospital cardiology, ECG, echocardiography, heart attack care, arrhythmia treatment, heart failure treatment, Dr Suresh Krishnamurthy cardiologist",
};

function setMetaTag(attrName, attrValue, content) {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinkTag(rel, href) {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function useCardiologySEO() {
  useEffect(() => {
    if (typeof document === "undefined") return;
    const prevTitle = document.title;
    document.title = SEO_DATA.title;

    setMetaTag("name", "description", SEO_DATA.description);
    setMetaTag("name", "keywords", SEO_DATA.keywords);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:title", SEO_DATA.title);
    setMetaTag("property", "og:description", SEO_DATA.description);
    setMetaTag("property", "og:url", SEO_DATA.url);
    setMetaTag("property", "og:image", SEO_DATA.image);
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", SEO_DATA.title);
    setMetaTag("name", "twitter:description", SEO_DATA.description);
    setMetaTag("name", "twitter:image", SEO_DATA.image);
    setLinkTag("canonical", SEO_DATA.url);

    const ldJsonId = "cardiology-jsonld";
    let script = document.getElementById(ldJsonId);
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = ldJsonId;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      name: "Excelcare Hospital — Cardiology Department",
      medicalSpecialty: "Cardiovascular",
      url: SEO_DATA.url,
      telephone: "+91-80-4905-8810",
      image: SEO_DATA.image,
      department: {
        "@type": "MedicalClinic",
        name: "Cardiology",
        medicalSpecialty: "Cardiovascular",
      },
      physician: {
        "@type": "Physician",
        name: "Dr. Suresh Krishnamurthy",
        medicalSpecialty: "Cardiovascular",
        jobTitle: "Senior Consultant Cardiologist · Founder, Excelcare Hospital",
      },
    });

    return () => {
      document.title = prevTitle;
    };
  }, []);
}

// ─── EXCELCARE BRAND PALETTE ──────────────────────────────────────────────
const C = {
  teal:       "#0D8182",
  tealDark:   "#0D8182",
  tealDeep:   "#0D8182",
  tealMid:    "#4A6B67",

  tealGlow:   "rgba(13,129,130,0.20)",
  tealSoft:   "#E8F5F3",
  tealFaint:  "rgba(13,129,130,0.08)",

  blueWash:   "#F7FBFA",
  blueTint:   "#E8F5F3",

  gold:       "#D7B56D",
  goldLight:  "#F1DCA8",
  goldFaint:  "rgba(215,181,109,0.14)",
  goldDark:   "#B99648",

  danger:     "#D9534F",
  dangerSoft: "rgba(217,83,79,0.14)",

  white:      "#FFFFFF",

  ink:        "#0D8182",
  inkMid:     "#0D8182",
  inkSoft:    "#0D8182",

  bodyDark:   "#0D8182",
  bodyMid:    "#4A6B67",
  bodyLight:  "rgba(255,255,255,0.88)",

  offWhite:   "#F7FBFA",
  glass:      "rgba(255,255,255,0.16)",
  glassStrong:"rgba(255,255,255,0.24)",

  border:     "rgba(13,129,130,0.18)",
  borderDark: "rgba(255,255,255,0.26)",
  borderGold: "rgba(215,181,109,0.42)",

  shadow:     "0 28px 86px rgba(13,129,130,0.14)",

  fD:         '"DM Serif Display","Playfair Display",Georgia,serif',
  fB:         '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};
// ─── CONTENT ─────────────────────────────────────────────────────────────
const conditions = [
  { title: "Coronary artery disease", desc: "Blockages in the heart arteries." },
  { title: "Chest pain / angina", desc: "Chest pain and related cardiac symptoms." },
  { title: "Heart attack care", desc: "Heart attack and post heart attack care." },
  { title: "Arrhythmias", desc: "Heart rhythm disorders." },
  { title: "Heart failure", desc: "Heart failure and weakened heart function." },
  { title: "Hypertension", desc: "High blood pressure." },
  { title: "High cholesterol", desc: "High cholesterol and cardiovascular risk factors." },
  { title: "Valvular heart diseases", desc: "Evaluation and care for heart valve diseases." },
  { title: "Congenital heart conditions", desc: "Congenital heart conditions in adults." },
  { title: "Peripheral vascular disease", desc: "Assessment of circulation and vascular health." },
  { title: "Hereditary heart conditions", desc: "Evaluation of hereditary heart conditions." },
];

const symptoms = [
  { label: "Chest pain or pressure", urgent: true },
  { label: "Breathing Difficulty or Shortness of breath", urgent: true },
  { label: "Palpitations or Awareness of heart beating", urgent: false },
  { label: "Dizziness or fainting", urgent: true },
  { label: "Swelling of the legs", urgent: false },
  { label: "Unusual tiredness", urgent: false },
  { label: "Reduced exercise tolerance", urgent: false },
  { label: "Pain spreading to the arm, jaw or back", urgent: true },
];

const emergencySigns = [
  "Severe chest pain, pressure, tightness, or heaviness lasting more than a few minutes",
  "Pain spreading to the arm, shoulder, neck, jaw, or back",
  "Sudden shortness of breath, even at rest or with minimal activity",
  "Cold sweats, nausea, or vomiting along with chest discomfort",
  "Dizziness, lightheadedness, or fainting",
  "Sudden rapid, irregular, or pounding heartbeat with discomfort",
  "Unexplained severe fatigue or weakness",
  "Sudden collapse or loss of consciousness",
];

const services = [
  { title: "Cardiac risk assessment and screening", desc: "Cardiac risk assessment and screening." },
  { title: "Pre-operative cardiac risk assessment", desc: "Pre-operative cardiac risk assessment and optimization." },
  { title: "Medical management of heart disease", desc: "Medical management of heart disease." },
  { title: "Hypertension and high cholesterol", desc: "Management of hypertension and high cholesterol." },
  { title: "Comprehensive heart failure care", desc: "Comprehensive heart failure care." },
  { title: "Arrhythmia evaluation and management", desc: "Evaluation and management of arrhythmias." },
  { title: "Post–heart attack care", desc: "Post–heart attack care and follow-up." },
  { title: "Preventive cardiology", desc: "Preventive cardiology and lifestyle guidance." },
  { title: "Specialised cardiac procedure coordination", desc: "Coordination and referral for specialised cardiac procedures when required." },
];

const diagnostics = [
  { name: "ECG", desc: "ECG." },
  { name: "Echocardiography", desc: "Echocardiography." },
  { name: "Treadmill test", desc: "Treadmill test." },
  { name: "Holter monitoring", desc: "Holter monitoring." },
  { name: "Ambulatory blood-pressure monitoring", desc: "Ambulatory blood-pressure monitoring." },
  { name: "Blood investigations", desc: "Blood investigations." },
  { name: "Chest imaging and other cardiac tests", desc: "Chest imaging and other cardiac tests based on availability." },
];

const expertise = [
  "Internal Medicine",
  "Adult Cardiology",
  "Heart Failure Management",
  "Echocardiography",
  "Nuclear Cardiology",
  "National Expert EECP (Natural Bypass Treatment)",
];

const doctors = [
  {
    name: "Dr. Suresh Krishnamurthy",
    designation:
      "Senior Consultant Cardiologist · Founder, Excelcare Hospital",
    qualifications:
      `MD, FMMC, FRCP (Edin.), FACC (USA)
American Board Certifications: Internal Medicine, Adult Cardiology, Comprehensive Echocardiography, and Nuclear Cardiology`,
    previousRole:
      "Former Director of Heart Failure Services and Associate Director of the Cardiovascular Fellowship Program at SUNY Stony Brook, New York",
    experience: "35+ years",
    languages: "English, Tamil, Telugu",
    opd: "10:00 AM to 1:00 PM · Tuesday, Thursday and Saturday",
    profile:
      `Dr. Suresh Krishnamurthy is an eminent cardiologist with more than 35 years of clinical, academic and leadership experience. He is known for ethical, evidence-based and patient-centred cardiac care.

An honours graduate of Madras Medical College, he pursued advanced training in Internal Medicine and Cardiology in the United Kingdom and the United States. He holds American Board certifications in Internal Medicine, Adult Cardiology, Comprehensive Echocardiography and Nuclear Cardiology.

During his tenure in the United States, Dr. Suresh served as Director of Heart Failure Services and Associate Director of the Cardiovascular Fellowship Program at SUNY Stony Brook, New York.

He founded Excelcare Hospital with a vision to bring world-class specialist care closer to families in South Bangalore through compassion, integrity, clinical excellence and transparent medical practice.`,
    expertise,
    image: drSureshKrishnamurthyImage,
    profileLink: "/doctors/dr-suresh-krishnamurthy",
    showProfileButton: true,
  },
  {
    name: "Dr. D Manjunath",
    designation: "Consultant Cardiologist",
    qualifications: "MBBS, MD (General Medicine), DM (Cardiology)",
    previousRole: "Consultant Cardiologist",
    experience: "18+ years",
    languages: "English, Kannada",
    opd: "By appointment",
    profile: "Consultant cardiologist providing evidence-based evaluation and management of adult cardiovascular conditions.",
    expertise: ["Adult Cardiology", "Hypertension", "Heart Disease Management"],
    image: drDManjunathImage,
    profileLink: null,
    showProfileButton: false,
  },
];

const faqs = [
  { q: "When is chest pain an emergency?", a: "Chest pain should be treated as an emergency if it is severe, lasts more than a few minutes, or is accompanied by symptoms such as sweating, breathlessness, dizziness, nausea, or pain spreading to the arm, jaw, or back. Immediate medical evaluation is essential." },
  { q: "What are the early warning signs of a heart attack?", a: "Common warning signs include chest discomfort or pressure, pain spreading to the arm, neck, jaw, or back, shortness of breath, sweating, nausea, and unexplained fatigue. Symptoms may be milder or atypical in some patients." },
  { q: "Do heart attacks always cause severe chest pain?", a: "No. While chest pain is the most common symptom, some heart attacks present with milder symptoms such as breathlessness, fatigue, dizziness, or nausea. In certain cases, symptoms may be subtle." },
  { q: "What tests may be advised during a cardiology consultation?", a: "Depending on your symptoms and risk factors, your doctor may recommend tests such as an ECG, echocardiogram, treadmill (stress) test, blood tests, or ambulatory monitoring." },
  { q: "Is chest pain always related to a heart problem?", a: "No. Chest pain can be caused by conditions such as acidity, muscle strain, lung issues, or anxiety. However, because serious heart conditions can present similarly, any new or unexplained chest pain should be evaluated by a doctor." },
  { q: "Can high blood pressure damage the heart?", a: "Yes. Uncontrolled high blood pressure can strain the heart and blood vessels over time, increasing the risk of heart attack, heart failure, stroke, and kidney disease." },
  { q: "Should I see a cardiologist even if I have no symptoms?", a: "Yes, especially if you have risk factors such as diabetes, high blood pressure, high cholesterol, smoking history, obesity, or a family history of heart disease. Preventive evaluation can help detect problems early and reduce future risk." },
  { q: "What is a heart check-up and why is it important?", a: "A heart check-up is a comprehensive evaluation of your cardiovascular health, including assessment of risk factors and relevant tests if needed. Regular check-ups help detect problems early and reduce the risk of serious complications." },
  { q: "What is preventive cardiology?", a: "Preventive cardiology focuses on identifying and reducing the risk of heart disease before it develops or progresses through screening, lifestyle guidance, and early treatment." },
];

// ─── UTILS ───────────────────────────────────────────────────────────────
function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ob = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); ob.disconnect(); }
    }, { threshold });
    ob.observe(el);
    return () => ob.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function FadeIn({ children, delay = 0, dir = "up", style = {}, className = "" }) {
  const [ref, vis] = useFadeIn();
  const ty = dir === "up" ? "28px" : "0";
  const tx = dir === "left" ? "-28px" : dir === "right" ? "28px" : "0";
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : `translate(${tx},${ty})`,
      transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms`,
      ...style,
    }}>{children}</div>
  );
}

function useCounter(to, duration = 1100) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ob = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ob.disconnect();
      let s = null;
      const step = (ts) => {
        if (!s) s = ts;
        const p = Math.min((ts - s) / duration, 1);
        setVal(Math.round(p * to));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    ob.observe(el);
    return () => ob.disconnect();
  }, [to, duration]);
  return [ref, val];
}

// ─── ECG SVG LINE ────────────────────────────────────────────────────────
function ECGLine({ width = 1200, height = 64, color = C.gold, opacity = 0.6 }) {
  const pathRef = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const [len, setLen] = useState(3000);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 300);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength() || 3000);
  }, []);
  const mid = height / 2;
  const seg = (x) =>
    `L${x},${mid} L${x+20},${mid} L${x+24},${mid-5} L${x+28},${mid+3} L${x+30},${mid} L${x+44},${mid} L${x+48},${mid-26} L${x+51},${mid+12} L${x+54},${mid-7} L${x+56},${mid} L${x+70},${mid} L${x+75},${mid-9} L${x+82},${mid} L${x+110},${mid}`;
  const d = `M0,${mid}${seg(0)}${seg(118)}${seg(236)}${seg(354)}${seg(472)}${seg(590)}${seg(708)}${seg(826)}${seg(944)}${seg(1062)} L${width},${mid}`;
  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" style={{ display: "block" }}>
      <path ref={pathRef} d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity={opacity}
        style={{ strokeDasharray: len, strokeDashoffset: drawn ? 0 : len, transition: "stroke-dashoffset 3s cubic-bezier(.16,1,.3,1)" }} />
    </svg>
  );
}

// ─── ICON: HEART PULSE ───────────────────────────────────────────────────
function IcoHeart({ size = 22, color = C.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      <path d="M3.22 12H9.5l1.5-3 2 4.5 1.5-2 1.5 2h3.28"/>
    </svg>
  );
}

// ─── ICON: ARROW ─────────────────────────────────────────────────────────
function IcoArrow({ size = 14, color = C.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}

// ─── SECTION EYEBROW ─────────────────────────────────────────────────────
// Matches the simple General Medicine section-label treatment:
// no pill, no separate tag background, just a short line + uppercase label.
function Tag({ children, light = false }) {
  return (
    <span className={`cardiology-eyebrow ${light ? "light" : ""}`}>
      {children}
    </span>
  );
}

// ─── INTERACTIVE: CARDIAC RISK CHECKER (new hero widget) ─────────────────
function RiskChecker() {
  const questions = [
    { id: "age", label: "Age over 45", weight: 2 },
    { id: "htn", label: "High blood pressure", weight: 2 },
    { id: "chol", label: "High cholesterol", weight: 2 },
    { id: "smoke", label: "Smoker or ex-smoker", weight: 2 },
    { id: "dm", label: "Diabetes", weight: 2 },
    { id: "fh", label: "Family history of heart disease", weight: 1 },
    { id: "obese", label: "Overweight or sedentary lifestyle", weight: 1 },
  ];

  const [checked, setChecked] = useState({});
  const score = questions.reduce((s, q) => s + (checked[q.id] ? q.weight : 0), 0);
  const maxScore = questions.reduce((s, q) => s + q.weight, 0);
  const pct = Math.round((score / maxScore) * 100);

  const isHighRisk = pct > 57;
  const isHighestRisk = pct === 100;

  const level =
    pct === 0
      ? null
      : isHighestRisk
        ? {
            label: "Highest Risk",
            msg: "Multiple major risk factors selected. Please consult a cardiologist as soon as possible.",
          }
        : pct <= 28
          ? {
              label: "Low Risk",
              msg: "Continue healthy habits and periodic heart check-ups.",
            }
          : pct <= 57
            ? {
                label: "Moderate Risk",
                msg: "Consider a preventive cardiac assessment soon.",
              }
            : {
                label: "High Risk",
                msg: "Please consult a cardiologist at your earliest.",
              };

  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }));

  const cardBg = isHighRisk
    ? "linear-gradient(135deg,#7A0C0C 0%, #B71C1C 48%, #D93636 100%)"
    : "linear-gradient(135deg, #0D8182 0%, #0D8182 58%, #0D8182 100%)";

  const resultBg = isHighRisk
    ? "linear-gradient(135deg,#8B0000 0%, #C62828 55%, #E53935 100%)"
    : "rgba(255,255,255,0.14)";

  return (
    <div
      className={`dark-risk-card glossy-panel risk-clean-card ${isHighRisk ? "risk-alert-red" : ""}`}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 34,
        background: isHighRisk ? "#B71C1C" : "#0D8182",
        border: isHighRisk
          ? "2px solid rgba(255,255,255,0.48)"
          : "1px solid rgba(255,255,255,0.26)",
        boxShadow: isHighRisk
          ? "0 34px 95px rgba(183,28,28,0.46)"
          : "0 34px 90px rgba(3,56,61,0.28)",
        isolation: "isolate",
        color: "#FFFFFF",
        transition: "all .4s ease",
      }}
    >
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: cardBg }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isHighRisk
              ? "radial-gradient(circle at 14% 16%, rgba(255,255,255,0.22), transparent 25%), radial-gradient(circle at 88% 18%, rgba(255,255,255,0.16), transparent 30%), radial-gradient(circle at 58% 100%, rgba(255,255,255,0.12), transparent 34%)"
              : "radial-gradient(circle at 14% 16%, rgba(255,255,255,0.16), transparent 24%), radial-gradient(circle at 86% 20%, rgba(255,255,255,0.12), transparent 28%), radial-gradient(circle at 58% 100%, rgba(255,255,255,0.10), transparent 34%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            opacity: 0.7,
          }}
        />
      </div>

      <div style={{ position: "relative", zIndex: 20, padding: "30px", color: "#FFFFFF", isolation: "isolate" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20, marginBottom: 22 }}>
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "#ffffff",
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ffffff" }} />
              Cardiac Risk Checker
            </div>

            <h3
              className="risk-title-force"
              style={{
                margin: 0,
                color: "#FFFFFF",
                fontFamily: C.fD,
                fontSize: "clamp(26px,3vw,38px)",
                fontWeight: 400,
                lineHeight: 1.1,
                textShadow: "0 2px 18px rgba(0,0,0,.25)",
              }}
            >
              Quick heart-risk awareness.
            </h3>

            <p
              className="risk-intro-force"
              style={{
                margin: "12px 0 0",
                maxWidth: 560,
                color: "rgba(255,255,255,.94)",
                fontSize: 15,
                lineHeight: 1.8,
                fontWeight: 500,
              }}
            >
Select the risk factors that apply to you. This quick assessment is designed to help you understand your potential heart-health risk. It is not a medical diagnosis or a substitute for a consultation with a qualified cardiologist. If you have chest pain, breathlessness, palpitations, or other concerning symptoms, please seek medical advice promptly.            </p>
          </div>

          <div
            className="risk-percent-circle"
            data-score={`${pct}%`}
            aria-label={`Risk score ${pct}%`}
            style={{
              width: 104,
              height: 104,
              borderRadius: "50%",
              background: isHighRisk ? "#ffffff" : "rgba(255,255,255,0.12)",
              border: isHighRisk ? "6px solid rgba(255,255,255,.25)" : "1px solid rgba(255,255,255,0.20)",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              boxShadow: isHighRisk
                ? "0 0 0 8px rgba(255,255,255,0.16), 0 18px 42px rgba(80,0,0,0.22)"
                : "inset 0 1px 0 rgba(255,255,255,0.24)",
              transition: "all .4s ease",
              position: "relative",
              zIndex: 60,
              overflow: "visible",
            }}
          >
            <span
              className="risk-percent-value"
              style={{
                color: isHighRisk ? "#B71C1C" : "#ffffff",
                WebkitTextFillColor: isHighRisk ? "#B71C1C" : "#ffffff",
                fontFamily: C.fD,
                fontSize: 31,
                fontWeight: 900,
                lineHeight: 1,
                display: "block",
                position: "relative",
                zIndex: 70,
                opacity: 1,
                visibility: "visible",
                textShadow: "none",
              }}
            >
              {pct}%
            </span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 22 }} className="risk-checker-grid">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }} className="risk-question-grid">
            {questions.map((q) => {
              const isChecked = !!checked[q.id];

              return (
                <button
                  key={q.id}
                  onClick={() => toggle(q.id)}
                  type="button"
                  className={`shine-card risk-option-card ${isChecked ? "risk-option-card-active" : ""}`}
                  style={{
                    minHeight: 62,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 18px",
                    borderRadius: 18,
                    background: isChecked ? (isHighRisk ? "#7A0C0C" : "#0D8182") : "#F7FBFA",
                    border: isChecked ? "2px solid rgba(255,255,255,0.72)" : "1px solid rgba(13,129,130,0.18)",
                    color: isChecked ? "#FFFFFF" : "#0D8182",
                    fontSize: 15,
                    fontWeight: 800,
                    fontFamily: C.fB,
                    textAlign: "left",
                    cursor: "pointer",
                    boxShadow: isChecked
                      ? "0 16px 34px rgba(80,0,0,.28)"
                      : "0 10px 24px rgba(3,56,61,.08)",
                    position: "relative",
                    overflow: "hidden",
                    transition: "transform .25s ease, box-shadow .25s ease, background .25s ease, border-color .25s ease",
                  }}
                >
                  <span
                    className="risk-option-check"
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 7,
                      flexShrink: 0,
                      background: isChecked ? "#FFFFFF" : "transparent",
                      border: isChecked ? "2px solid #FFFFFF" : "2px solid rgba(6,96,104,.28)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isChecked && (
                      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        <path
                          d="M2 6L5 9L10 3"
                          stroke={isHighRisk ? "#7A0C0C" : "#0D8182"}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>

                  <span
                    className="risk-option-label"
                    style={{
                      color: isChecked ? "#FFFFFF" : "#0D8182",
                      fontSize: 15,
                      fontWeight: 900,
                      fontFamily: C.fB,
                      lineHeight: 1.35,
                      opacity: 1,
                    }}
                  >
                    {q.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="risk-result-force"
            style={{
              padding: 20,
              borderRadius: 24,
              background: resultBg,
              border: isHighRisk
                ? "2px solid rgba(255,255,255,0.58)"
                : "1px solid rgba(255,255,255,0.28)",
              boxShadow: isHighRisk
                ? "0 24px 70px rgba(183,28,28,.45), inset 0 1px 0 rgba(255,255,255,.26)"
                : "inset 0 1px 0 rgba(255,255,255,0.16), 0 18px 48px rgba(0,0,0,0.10)",
              color: "#FFFFFF",
              position: "relative",
              zIndex: 12,
              transition: "all .4s ease",
            }}
          >
            <span
              style={{
                display: "block",
                color: "#ffffff",
                fontSize: 10,
                fontWeight: 900,
                letterSpacing: "1.2px",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Result
            </span>

            <div
              style={{
                height: 8,
                borderRadius: 999,
                background: "rgba(255,255,255,0.22)",
                border: "1px solid rgba(255,255,255,0.25)",
                overflow: "hidden",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${pct}%`,
                  borderRadius: 999,
                  background: "#ffffff",
                  transition: "width .5s ease",
                }}
              />
            </div>

            {level ? (
              <>
                <strong
                  style={{
                    display: "block",
                    color: "#ffffff",
                    fontFamily: C.fD,
                    fontSize: 26,
                    fontWeight: 400,
                    marginBottom: 8,
                  }}
                >
                  {isHighRisk ? "⚠️ " : ""}
                  {level.label}
                </strong>

                <p
                  style={{
                    margin: 0,
                    color: "rgba(255,255,255,0.96)",
                    fontSize: 13.5,
                    lineHeight: 1.7,
                    fontWeight: 600,
                  }}
                >
                  {level.msg}
                </p>
              </>
            ) : (
              <p style={{ margin: 0, color: "rgba(255,255,255,0.86)", fontSize: 13.5, lineHeight: 1.7 }}>
                Select risk factors to view a simple awareness result.
              </p>
            )}

            <a
              href="/book-appointment"
              className="risk-book-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 18,
                minHeight: 44,
                padding: "0 20px",
                borderRadius: 999,
                background: isHighRisk ? "#ffffff" : C.goldLight,
                color: isHighRisk ? "#B71C1C" : C.tealDeep,
                fontSize: 13,
                fontWeight: 900,
                textDecoration: "none",
                gap: 8,
                boxShadow: isHighRisk ? "0 14px 34px rgba(90,0,0,.22)" : "none",
              }}
            >
              Book Assessment <IcoArrow size={13} color={isHighRisk ? "#B71C1C" : C.tealDeep} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}



// ─── INTERACTIVE: PREMIUM HEART HERO ─────────────────────────────────────
function InteractiveHeartHero() {
  const [active, setActive] = useState("pulse");

  const highlights = {
    pulse: {
      eyebrow: "Live Rhythm",
      value: "72",
      suffix: "BPM",
      label: "Stable resting pulse",
      desc: "Tap the heart to cycle through cardiac-care highlights.",
    },
    emergency: {
      eyebrow: "Emergency Ready",
      value: "24/7",
      suffix: "",
      label: "Rapid response care",
      desc: "Immediate support for chest pain, breathlessness and urgent symptoms.",
    },
    screening: {
      eyebrow: "Preventive Care",
      value: "35+",
      suffix: "Yrs",
      label: "Specialist experience",
      desc: "Early screening, diagnosis and long-term cardiac wellness guidance.",
    },
  };

  const activeItem = highlights[active];
  const cycle = () => {
    setActive((prev) =>
      prev === "pulse" ? "emergency" : prev === "emergency" ? "screening" : "pulse"
    );
  };

  return (
    <div className="interactive-heart-wrap" aria-label="Interactive cardiac care highlight">
      <div className="heart-glow heart-glow-one" aria-hidden="true" />
      <div className="heart-glow heart-glow-two" aria-hidden="true" />
      <div className="heart-orbit orbit-one" aria-hidden="true" />
      <div className="heart-orbit orbit-two" aria-hidden="true" />

      <button
        type="button"
        className="hero-heart-main"
        onClick={cycle}
        aria-label="Change cardiac care highlight"
      >
        <span className="heart-click-label">Tap</span>
        <svg viewBox="0 0 120 110" className="hero-heart-svg" aria-hidden="true">
          <path d="M60 100C28 72 10 55 10 32C10 16 22 5 38 5C47 5 55 10 60 18C65 10 73 5 82 5C98 5 110 16 110 32C110 55 92 72 60 100Z" />
        </svg>
        <div className="heart-ecg" aria-hidden="true">
          <ECGLine height={42} color={C.white} opacity={0.95} />
        </div>
      </button>

      <div className="heart-info-card">
        <span>{activeItem.eyebrow}</span>
        <strong>
          {activeItem.value}
          {activeItem.suffix && <small>{activeItem.suffix}</small>}
        </strong>
        <h4>{activeItem.label}</h4>
        <p>{activeItem.desc}</p>
      </div>

      <div className="heart-chip chip-one" onClick={() => setActive("pulse")} role="button" tabIndex={0}>Live Pulse</div>
      <div className="heart-chip chip-two" onClick={() => setActive("emergency")} role="button" tabIndex={0}>Emergency Care</div>
      <div className="heart-chip chip-three" onClick={() => setActive("screening")} role="button" tabIndex={0}>Preventive Screening</div>
    </div>
  );
}

// ─── HERO: PREMIUM CARDIOLOGY VIDEO PANEL ────────────────────────────────
function HeroVideoFeature() {
  return (
    <div className="hero-video-stage" aria-label="Premium cardiology care video">
      <div className="hero-video-glow hero-video-glow-one" aria-hidden="true" />
      <div className="hero-video-glow hero-video-glow-two" aria-hidden="true" />

      <div className="hero-video-card glass-panel">
        <video
          className="hero-video hero-video-desktop"
          src={heroCardiologyVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Excelcare cardiology care video"
        />

        <img
          className="hero-video-mobile-image"
          src={mobileCardiologyHeroImage}
          alt="Cardiology care at Excelcare Hospital"
          loading="eager"
          decoding="async"
        />
        <div className="hero-video-overlay" aria-hidden="true" />
        <div className="hero-video-shine" aria-hidden="true" />

        <div className="hero-video-badge glass-panel">
          <span>Advanced Cardiology</span>
          <strong>Care that feels precise, calm and premium.</strong>
        </div>

        <div className="hero-video-mini glass-panel">
          <IcoHeart size={18} color={C.white} />
          <div>
            <span>Heart Care</span>
            <strong>Consult · Diagnose · Prevent</strong>
          </div>
        </div>
      </div>
    </div>
  );
}


// ─── INTERACTIVE: FLOATING APPOINTMENT CORNER ────────────────────────────
function FloatingAppointmentCorner() {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState("Today");
  const slots = ["Today", "Tomorrow", "This Week"];

  return (
    <div
      className="floating-appt quick-appointment-panel"
      style={{
        position: "absolute",
        right: 28,
        bottom: 28,
        zIndex: 5,
        width: open ? 330 : 74,
        minHeight: open ? 252 : 74,
        borderRadius: open ? 28 : 999,
        background: "rgba(255,255,255,0.88)",
        border: `1px solid ${C.border}`,
        boxShadow: "0 28px 80px rgba(1,50,56,0.20)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        overflow: "hidden",
        transition: "all .34s cubic-bezier(.16,1,.3,1)",
      }}
    >
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open quick appointment panel"
          style={{
            width: "100%",
            height: 74,
            border: 0,
            background: "linear-gradient(135deg, #0D8182, #0D8182)",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
          }}
        >
          <IcoHeart size={28} color={C.goldLight} />
        </button>
      ) : (
        <div className="quick-appointment-content" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <span style={{ color: C.teal, fontSize: 10, fontWeight: 900, letterSpacing: "1.2px", textTransform: "uppercase" }}>
                Quick Access
              </span>
              <h4 style={{ margin: "6px 0 0", color: C.tealDeep, fontFamily: C.fD, fontSize: 24, fontWeight: 400 }}>
                Book cardiac care
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick appointment panel"
              style={{ width: 34, height: 34, borderRadius: "50%", border: `1px solid ${C.border}`, background: C.white, color: C.tealDeep, cursor: "pointer", fontSize: 18 }}
            >
              ×
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 16 }}>
            {slots.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSlot(item)}
                style={{
                  minHeight: 44,
                  borderRadius: 14,
                  border: `1px solid ${slot === item ? C.borderGold : C.border}`,
                  background: slot === item ? C.tealFaint : C.tealFaint,
                  color: slot === item ? C.teal : C.tealDeep,
                  fontFamily: C.fB,
                  fontSize: 11.5,
                  fontWeight: 900,
                  cursor: "pointer",
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <p style={{ margin: "0 0 16px", color: C.bodyDark, fontSize: 13, lineHeight: 1.65 }}>
            Selected: <strong style={{ color: C.tealDeep }}>{slot}</strong>. Our team can guide you for ECG, echo, preventive review or emergency direction.
          </p>

          <a href="/book-appointment" className="crd-btn-fill" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, minHeight: 46, borderRadius: 999, background: C.teal, color: C.white, textDecoration: "none", fontSize: 13, fontWeight: 900 }}>
            Continue Booking <IcoArrow size={13} color={C.white} />
          </a>
        </div>
      )}
    </div>
  );
}

// ─── SECTION: HERO ───────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="cardiology-hero"
      className="cardiology-hero-section cardiology-gm-hero"
      aria-label="Excelcare Cardiology Department"
    >
      <video
        className="cardiology-gm-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate nofullscreen"
        aria-label="Excelcare cardiology care"
      >
        <source src={heroCardiologyVideo} type="video/mp4" />
      </video>

      <div className="cardiology-gm-hero-shade" />

      <div className="cardiology-gm-wrap cardiology-gm-hero-grid">
        <FadeIn dir="left" className="cardiology-gm-hero-copy">
          <span className="cardiology-gm-eyebrow">
            Cardiology · Excelcare Hospital
          </span>

          <h1>
            Premium Heart
            <br />
            <em>&amp; Vascular Care.</em>
          </h1>

          <p>
            Expert cardiology care focused on early diagnosis, preventive
            screening, advanced diagnostics and long-term heart health.
          </p>

          <div className="cardiology-gm-actions">
            <a
              href="/book-appointment"
              className="cardiology-gm-btn cardiology-gm-btn-gold"
            >
Request an Appointment            </a>

            <a
              href="tel:08049058810"
              className="cardiology-gm-btn cardiology-gm-btn-glass"
            >
              Call 080 4905 8810
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={120} dir="right" className="cardiology-gm-hero-card">
          <span>Cardiology</span>

          <strong>
            Comprehensive heart care from prevention and diagnosis to ongoing
            cardiac management.
          </strong>

          <div className="cardiology-gm-hero-card-list">
            <small>01</small>
            <p>Preventive cardiac screening</p>

            <small>02</small>
            <p>Advanced heart diagnostics</p>

            <small>03</small>
            <p>24/7 emergency cardiac support</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}


// ─── SECTION: OVERVIEW ───────────────────────────────────────────────────
function Overview() {
  const [[r1, v1], [r2, v2], [r3, v3]] = [useCounter(35), useCounter(11), useCounter(9)];

  return (
    <section className="cardiology-light-section overview-section" style={{ padding: "96px 0", background: `linear-gradient(135deg, #FFFFFF 0%, #E8F5F3 54%, rgba(13,129,130,0.12) 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -180, right: -140, width: 460, height: 460, borderRadius: "50%", background: "radial-gradient(circle, rgba(112,183,191,0.28), transparent 68%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -180, left: -120, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,129,130,0.16), transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <div className="overview-grid inner-contrast-panel" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center", padding: 24, borderRadius: 40, background: "linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(232,244,245,0.94) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 30px 90px rgba(0,0,0,0.24)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)" }}>
          <FadeIn dir="left" className="overview-visual-column">
            <div className="overview-heart-feature glass-panel">
              <InteractiveHeartHero />
            </div>
          </FadeIn>

          <FadeIn delay={80} className="overview-content-column">
            <Tag>Department Overview</Tag>
            <h2 className="cardiology-section-heading" style={{ margin: "0 0 18px", fontFamily: C.fD, fontSize: "clamp(30px,3.6vw,50px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.035em", fontWeight: 400 }}>
              Comprehensive cardiac care, from first consultation
              <em style={{ display: "block", fontStyle: "italic", color: C.teal }}> to recovery.</em>
            </h2>

            <p style={{ color: C.bodyDark, fontSize: 16, lineHeight: 1.85, marginBottom: 16 }}>
              The Cardiology Department delivers comprehensive, patient-centred care for the diagnosis and treatment of heart and blood vessel conditions. With a strong emphasis on risk assessment, prevention of heart disease, early detection, and personalised treatment plans, we support patients through every stage—from initial consultation to long-term cardiac care and follow-up.
            </p>
            <p style={{ color: C.bodyDark, fontSize: 16, lineHeight: 1.85, marginBottom: 32 }}>
              Our team also provides evaluation and preventive care for patients at risk of developing cardiovascular disease.
            </p>

            <div className="overview-stats" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
              {[[r1, v1, "35+", "Years Experience"], [r2, v2, "11+", "Conditions Treated"], [r3, v3, "9", "Services"]].map(([r, v, suffix, label]) => (
                <div key={label} style={{ padding: "20px 14px", borderRadius: 18, background: C.white, border: `1px solid ${C.border}`, textAlign: "center", boxShadow: "0 14px 34px rgba(13,129,130,0.08)" }}>
                  <strong ref={r} style={{ display: "block", fontFamily: C.fD, fontSize: 30, color: C.tealDeep, fontWeight: 400 }}>
                    {v > 0 ? v : suffix.replace(/\d+/, "")}
                    {v > 0 && suffix.replace(/\d+/, "")}
                  </strong>
                  <span style={{ display: "block", fontSize: 10.5, fontWeight: 800, color: C.teal, marginTop: 5, textTransform: "uppercase", letterSpacing: "0.07em", lineHeight: 1.4 }}>{label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}


function useHorizontalAutoScroll(ref, itemCount, delay = 2600) {
  useEffect(() => {
    const element = ref.current;
    if (!element || itemCount <= 1) return undefined;

    let paused = false;
    let resumeTimer;
    let interval;

    const pauseTemporarily = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        paused = false;
      }, 5000);
    };

    const moveNext = () => {
      if (paused || !element) return;

      const firstItem = element.firstElementChild;
      if (!firstItem) return;

      const styles = window.getComputedStyle(element);
      const gap = parseFloat(styles.columnGap || styles.gap || "0");
      const step = firstItem.getBoundingClientRect().width + gap;
      const maxScroll = element.scrollWidth - element.clientWidth;

      if (element.scrollLeft >= maxScroll - step * 0.55) {
        element.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        element.scrollBy({ left: step, behavior: "smooth" });
      }
    };

    interval = window.setInterval(moveNext, delay);

    element.addEventListener("pointerdown", pauseTemporarily, { passive: true });
    element.addEventListener("touchstart", pauseTemporarily, { passive: true });
    element.addEventListener("wheel", pauseTemporarily, { passive: true });
    element.addEventListener("mouseenter", pauseTemporarily);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(resumeTimer);
      element.removeEventListener("pointerdown", pauseTemporarily);
      element.removeEventListener("touchstart", pauseTemporarily);
      element.removeEventListener("wheel", pauseTemporarily);
      element.removeEventListener("mouseenter", pauseTemporarily);
    };
  }, [ref, itemCount, delay]);
}

// ─── SECTION: CONDITIONS ─────────────────────────────────────────────────
function Conditions() {
  const [hov, setHov] = useState(null);
  const conditionsScrollRef = useRef(null);

  useHorizontalAutoScroll(conditionsScrollRef, conditions.length);

  return (
    <section id="conditions" className="cardiology-light-section conditions-section" style={{ padding: "82px 0", background: "linear-gradient(135deg, #E8F5F3 0%, #ffffff 48%, #E8F5F3 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <img
          src={conditionsImg}
          alt=""
          aria-hidden="true"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 36%", opacity: 0.08, filter: "saturate(0.65)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(3,56,61,0.88), rgba(4,77,84,0.92))" }} />
      </div>

      <div className="inner-contrast-panel" style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto", padding: "34px", borderRadius: 42, background: "linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(232,244,245,0.94) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 30px 90px rgba(0,0,0,0.24)" }}>
        <FadeIn>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 52, flexWrap: "wrap", gap: 20 }}>
            <div>
              <Tag>Conditions We Treat</Tag>
              <h2 style={{ margin: 0, fontFamily: C.fD, fontSize: "clamp(28px,3.5vw,52px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
                Heart conditions
                <br />
                <em style={{ fontStyle: "italic", color: C.teal }}>diagnosed and managed.</em>
              </h2>
            </div>
            <p className="conditions-intro-copy" style={{ maxWidth: 420, color: C.bodyDark, fontSize: 15, lineHeight: 1.8, margin: 0 }}>
              From blockages to rhythm disorders, our team manages a broad range of cardiovascular conditions with precision.
            </p>
          </div>
        </FadeIn>

        <div ref={conditionsScrollRef} className="conditions-grid auto-scroll-row" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {conditions.map((item, i) => (
            <FadeIn key={item.title} delay={i * 28}>
              <article
                className={`premium-condition-card${hov === i ? " is-hovered" : ""}`}
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
              >
                <div className="premium-condition-top">
                  <span className="premium-condition-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="premium-condition-icon">
                    <IcoHeart size={17} color={C.goldLight} />
                  </span>
                </div>

                <div className="premium-condition-copy">
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>

                <span className="premium-condition-line" aria-hidden="true" />
              </article>
            </FadeIn>
          ))}
        </div>
      </div>

    </section>
  );
}

// ─── SECTION: SYMPTOMS — light patient-friendly selector ─────────
function Symptoms() {
  return (
    <section
      className="compact-symptoms cardiology-light-section symptoms-section"
      style={{
        padding: "58px 0",
        background:
          "linear-gradient(135deg, #FFFFFF 0%, #E8F5F3 54%, rgba(13,129,130,0.12) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(13,129,130,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(13,129,130,0.035) 1px,transparent 1px)",
          backgroundSize: "38px 38px",
          pointerEvents: "none",
        }}
      />

      <div className="symptom-lines-shell">
        <FadeIn className="symptom-lines-head">
          <Tag>Symptoms to Watch</Tag>

          <h2>
            Symptoms that may need
            <em> medical attention.</em>
          </h2>

          <p>
            Persistent, recurring or sudden symptoms should be assessed by a
            qualified medical professional.
          </p>
        </FadeIn>

        <div className="symptom-line-list">
          {symptoms.map((symptom, index) => (
            <FadeIn key={symptom.label} delay={(index % 4) * 35}>
              <article
                className={`symptom-line-item${symptom.urgent ? " is-priority" : ""}`}
              >
                <span className="symptom-line-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="symptom-line-icon">
                  <IcoHeart
                    size={16}
                    color={symptom.urgent ? C.gold : C.teal}
                  />
                </span>

                <strong>{symptom.label}</strong>

                <small>
                  {symptom.urgent ? "Priority" : "Monitor"}
                </small>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="symptom-line-note">
          <span aria-hidden="true" />
          <p>
            Sudden severe chest pain, fainting or significant breathlessness
            requires immediate medical attention.
          </p>
        </div>
      </div>
    </section>
  );
}


// ─── SECTION: EMERGENCY ──────────────────────────────────────────────────
function Emergency() {
  return (
    <section className="cardiology-light-section emergency-section" style={{ padding: "72px 0", background: "linear-gradient(135deg, #ffffff 0%, #E8F5F3 58%, #F7FBFA 100%)", borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, position: "relative", overflow: "hidden" }}>
      <div className="inner-contrast-panel" style={{ width: "min(1220px,calc(100% - 40px))", margin: "0 auto", padding: "34px", borderRadius: 42, background: "linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(232,244,245,0.94) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 30px 90px rgba(0,0,0,0.24)" }}>
        <div className="emergency-grid" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 56, alignItems: "center" }}>
          <FadeIn dir="left">
            <Tag>Emergency Care</Tag>
            <h2 style={{ margin: "0 0 18px", fontFamily: C.fD, fontSize: "clamp(26px,3vw,44px)", color: C.tealDeep, lineHeight: 1.1, letterSpacing: "-0.03em", fontWeight: 400 }}>
              Do not delay if these
              <br />
              <em style={{ color: C.teal, fontStyle: "italic" }}>symptoms occur.</em>
            </h2>
            <p style={{ color: C.bodyDark, fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>
              Seek emergency care immediately. Do not wait for symptoms to pass.
            </p>
            <a href="tel:08049058810" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 54, padding: "0 28px", borderRadius: 999, background: C.teal, color: C.white, fontSize: 16, fontWeight: 900, textDecoration: "none", boxShadow: "0 16px 40px rgba(13,129,130,0.18)" }}>
              Emergency: 080 4905 8810
            </a>
          </FadeIn>

          <FadeIn delay={60}>
            <div style={{ display: "grid", gap: 8 }}>
              {emergencySigns.map((sign, i) => (
                <div key={i} className="shine-card" style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "15px 18px", borderRadius: 16, background: C.white, border: `1px solid ${C.border}`, transition: "all .2s ease", boxShadow: "0 10px 24px rgba(13,129,130,0.08)", position: "relative", overflow: "hidden" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.gold, marginTop: 8, flexShrink: 0 }} />
                  <p style={{ margin: 0, color: C.bodyDark, fontSize: 13.5, lineHeight: 1.65 }}>{sign}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}


// ─── SECTION: SERVICES ───────────────────────────────────────────────────
function Services() {
  const [expanded, setExpanded] = useState(false);
  const visibleServices = expanded ? services : services.slice(0, 4);

  return (
    <section
      className="cardiology-light-section services-section"
      style={{
        padding: "72px 0",
        background:
          "linear-gradient(135deg, #FFFFFF 0%, #E8F5F3 54%, rgba(13,129,130,0.12) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(6,96,104,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(6,96,104,0.035) 1px,transparent 1px)",
          backgroundSize: "38px 38px",
          pointerEvents: "none",
        }}
      />

      <div
        className="treatment-points-shell"
        style={{
          position: "relative",
          zIndex: 2,
          width: "min(1040px,calc(100% - 40px))",
          margin: "0 auto",
        }}
      >
        <FadeIn>
          <div className="treatment-points-header">
            <Tag>Treatments &amp; Services</Tag>

            <h2>
              Complete cardiac care
              <br />
              <em>under one pathway.</em>
            </h2>

            <p>
              Explore the key cardiology treatments and support services available
              at Excelcare Hospital.
            </p>
          </div>
        </FadeIn>

        <div className="treatment-points-list">
          {visibleServices.map((item, index) => (
            <FadeIn key={item.title} delay={index * 35}>
              <article className="treatment-point-row">
                <div className="treatment-point-icon">
                  <IcoHeart size={19} color={C.tealDeep} />
                </div>

                <div className="treatment-point-copy">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>

                <div className="treatment-point-accent">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        {services.length > 4 && (
          <div className="treatment-more-wrap">
            <button
              type="button"
              className="treatment-more-button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
            >
              <span className="treatment-more-label">{expanded ? "Show Fewer Treatments" : "View More Treatments & Services"}</span>
              <b>{expanded ? "−" : "+"}</b>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── SECTION: DIAGNOSTICS ────────────────────────────────────────────────
function Diagnostics() {
  const [sel, setSel] = useState(0);
  return (
    <section className="cardiology-light-section diagnostics-section" style={{ padding: "82px 0", background: `linear-gradient(135deg, #FFFFFF 0%, #E8F5F3 54%, rgba(13,129,130,0.12) 100%)` }}>
      <div style={{ width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <div className="diag-grid-outer" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "stretch" }}>
          <FadeIn dir="left">
            <div className="glossy-panel diagnostics-content-card" style={{ height: "100%", padding: "34px", borderRadius: 34, background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.16)", boxShadow: C.shadow }}>
              <Tag>Diagnostic Facilities</Tag>
              <h2
  className="diagnostics-title"
  style={{
    margin: "0 0 18px",
    fontFamily: C.fD,
    fontSize: "clamp(28px,3.4vw,50px)",
    color: C.goldLight,
    lineHeight: 1.06,
    letterSpacing: "-0.03em",
    fontWeight: 400,
  }}
>
  Clinical support for<br />
  <em style={{ fontStyle: "italic", color: C.goldLight }}>
    accurate evaluation.
  </em>
</h2>
              <p className="diagnostics-intro" style={{ color: "rgba(255,255,255,0.82)", fontSize: 16, lineHeight: 1.85, marginBottom: 28 }}>
                Diagnostic and clinical support for comprehensive cardiac evaluation — from basic to advanced testing — available at Excelcare Hospital.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {diagnostics.map((item, i) => (
                  <button key={item.name} type="button" onClick={() => setSel(i)} className={`shine-card diagnostic-option ${sel === i ? "is-active" : ""}`} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderRadius: 16, background: sel === i ? C.tealMid : "rgba(255,255,255,0.10)", border: `1px solid ${sel === i ? C.tealGlow : "rgba(255,255,255,0.16)"}`, cursor: "pointer", fontFamily: C.fB, transition: "all .2s ease", textAlign: "left", width: "100%", color: C.white, position: "relative", overflow: "hidden" }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: sel === i ? C.goldLight : C.white, border: `1px solid ${sel === i ? C.goldLight : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <IcoHeart size={16} color={sel === i ? C.tealDeep : C.teal} />
                    </div>
                    <div>
                      <strong style={{ display: "block", color: C.white, fontSize: 14, fontWeight: 900 }}>{item.name}</strong>
                      {sel === i && <span style={{ display: "block", color: "rgba(255,255,255,0.86)", fontSize: 12.5, lineHeight: 1.55, marginTop: 2 }}>{item.desc}</span>}
                    </div>
                    {sel === i && <div style={{ marginLeft: "auto", flexShrink: 0 }}><IcoArrow size={13} color={C.white} /></div>}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={80}>
            <div className="equal-image-card glossy-panel" style={{ borderRadius: "34px 120px 34px 34px", overflow: "hidden", height: "100%", minHeight: 560, boxShadow: "0 36px 80px rgba(6,96,104,0.14)", border: `1px solid ${C.border}`, background: C.white }}>
              <img src={diagnosticsImg} alt="Diagnostic facilities at Excelcare" className="section-image" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", filter: "saturate(0.82)" }} />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}


// ─── SECTION: DOCTOR ─────────────────────────────────────────────────────
function Doctor() {
  const [active, setActive] = useState(0);
  const selectedDoctor = doctors[active] || doctors[0];

  return (
    <section className="doctor-section cardiology-light-section" style={{ padding: "86px 0", background: `linear-gradient(135deg, #FFFFFF 0%, #E8F5F3 54%, rgba(13,129,130,0.12) 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -180, right: -120, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(6,96,104,0.14), transparent 68%)" }} />
        <div style={{ position: "absolute", bottom: -180, left: -120, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(6,96,104,0.10), transparent 70%)" }} />
      </div>

      <div className="inner-contrast-panel" style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto", padding: "34px", borderRadius: 42, background: "linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(232,244,245,0.94) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 30px 90px rgba(0,0,0,0.24)" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 42 }}>
          <Tag>Doctors Associated with the Specialty</Tag>
          <h2 style={{ margin: 0, fontFamily: C.fD, fontSize: "clamp(28px,3.4vw,50px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
            Cardiology specialists <em style={{ fontStyle: "italic", color: C.teal }}>available for care.</em>
          </h2>
        </FadeIn>

        <div className="doctor-list-grid doctor-desktop-only" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
          {doctors.map((doc, i) => {
            const isActive = i === active;
            return (
              <button
                key={doc.name}
                type="button"
                onClick={() => setActive(i)}
                className="doctor-mini-card"
                style={{
                  padding: 0,
                  minHeight: 248,
                  borderRadius: 26,
                  overflow: "hidden",
                  border: `1px solid ${isActive ? "rgba(6,96,104,0.42)" : C.border}`,
                  background: isActive ? "linear-gradient(135deg, #ffffff 0%, #E8F5F3 100%)" : C.white,
                  boxShadow: isActive ? "0 26px 70px rgba(6,96,104,0.24)" : "0 14px 38px rgba(6,96,104,0.12)",
                  cursor: "pointer",
                  textAlign: "left",
                  fontFamily: C.fB,
                  transition: "transform .24s ease, box-shadow .24s ease, border-color .24s ease",
                }}
              >
                <div style={{ height: 150, position: "relative", overflow: "hidden", background: C.tealFaint }}>
                  <img src={doc.image || doctorImg} alt={doc.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", filter: "saturate(.82)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(6,96,104,0.04), rgba(6,96,104,0.72))" }} />
                  <span style={{ position: "absolute", right: 14, top: 14, width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", background: isActive ? C.teal : "rgba(255,255,255,0.88)", border: "1px solid rgba(255,255,255,0.34)" }}>
                    <IcoHeart size={15} color={isActive ? C.white : C.teal} />
                  </span>
                </div>
                <div style={{ padding: "16px 17px 18px" }}>
                  <strong style={{ display: "block", color: C.tealDeep, fontSize: 15, fontWeight: 900, lineHeight: 1.3 }}>{doc.name}</strong>
                  <span style={{ display: "block", color: C.teal, fontSize: 12.2, fontWeight: 800, lineHeight: 1.45, marginTop: 5 }}>{doc.designation}</span>
                  <span style={{ display: "inline-flex", marginTop: 10, padding: "6px 10px", borderRadius: 999, background: C.tealFaint, color: C.tealDeep, fontSize: 10.5, fontWeight: 900, letterSpacing: ".08em", textTransform: "uppercase" }}>{doc.experience}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="doctor-mobile-compact">
          <div className="doctor-mobile-card">
            <div className="doctor-mobile-image-wrap">
              <img
                src={selectedDoctor.image || doctorImg}
                alt={selectedDoctor.name}
                className="doctor-mobile-image"
              />
            </div>

            <div className="doctor-mobile-content">
              <span className="doctor-mobile-label">Cardiology Specialist</span>

              <h3>{selectedDoctor.name}</h3>

              <p>{selectedDoctor.designation}</p>

              <div className="doctor-mobile-tags">
                {selectedDoctor.expertise.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              {selectedDoctor.showProfileButton && selectedDoctor.profileLink && (
                <Link
                  to="/doctors/dr-suresh-krishnamurthy"
                  className="doctor-mobile-profile-btn"
                  aria-label={`View ${selectedDoctor.name} full profile`}
                >
                  View Full Profile
                  <IcoArrow size={13} color={C.white} />
                </Link>
              )}
            </div>
          </div>
        </div>

        <FadeIn delay={80}>
          <div className="doctor-detail-grid doctor-desktop-only" style={{ display: "grid", gridTemplateColumns: "0.78fr 1.22fr", gap: 22, alignItems: "stretch" }}>
            <div style={{ borderRadius: 32, background: `linear-gradient(145deg, ${C.tealDeep}, ${C.teal})`, padding: 24, color: C.white, boxShadow: "0 30px 86px rgba(6,96,104,0.24)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,0.14), transparent 42%)", pointerEvents: "none" }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <span style={{ display: "block", color: "rgba(255,255,255,0.76)", fontSize: 10.5, fontWeight: 900, letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: 8 }}>Selected Doctor</span>
                <h3 style={{ margin: 0, color: C.white, fontFamily: C.fD, fontSize: "clamp(28px,3vw,42px)", lineHeight: 1.05, fontWeight: 400 }}>{selectedDoctor.name}</h3>
                <p style={{ margin: "10px 0 20px", color: "rgba(255,255,255,0.86)", fontSize: 14.5, lineHeight: 1.7, fontWeight: 700 }}>{selectedDoctor.designation}</p>

                <div style={{ display: "grid", gap: 10 }}>
                  {[
                    ["Qualifications", selectedDoctor.qualifications],
                    ["OPD days and timings", selectedDoctor.opd],
                    ["Languages Spoken", selectedDoctor.languages],
                    ["Previous Role", selectedDoctor.previousRole],
                  ].map(([label, val]) => (
                    <div key={label} style={{ padding: "15px 16px", borderRadius: 18, background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.28)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)" }}>
                      <span style={{ display: "block", color: C.goldLight, fontSize: 10, fontWeight: 900, letterSpacing: "1.1px", textTransform: "uppercase", marginBottom: 5 }}>{label}</span>
                      <p style={{ margin: 0, color: C.white, fontSize: 13.2, lineHeight: 1.65, fontWeight: 700, whiteSpace: "pre-line" }}>{val}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ padding: "28px 30px", borderRadius: 28, background: C.white, border: `1px solid ${C.border}`, boxShadow: "0 16px 44px rgba(6,96,104,0.12)" }}>
                <span style={{ display: "block", color: C.teal, fontSize: 10.5, fontWeight: 900, letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: 10 }}>Profile</span>
                <p style={{ margin: 0, color: C.bodyDark, fontSize: 15, lineHeight: 1.82, whiteSpace: "pre-line" }}>{selectedDoctor.profile}</p>
              </div>

              <div style={{ padding: "24px 26px", borderRadius: 26, background: C.white, border: `1px solid ${C.border}`, boxShadow: "0 16px 44px rgba(6,96,104,0.12)" }}>
                <span style={{ display: "block", color: C.teal, fontSize: 10.5, fontWeight: 900, letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: 12 }}>Areas of Expertise</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                  {selectedDoctor.expertise.map((e) => (
                    <span key={e} style={{ padding: "8px 13px", borderRadius: 999, background: C.tealFaint, border: `1px solid ${C.border}`, color: C.tealDeep, fontSize: 12.5, fontWeight: 900 }}>{e}</span>
                  ))}
                </div>
              </div>

              <Link
                to={`/book-appointment?doctor=${encodeURIComponent(selectedDoctor.name)}`}
                className="crd-btn-fill"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  minHeight: 52,
                  borderRadius: 999,
                  background: C.teal,
                  color: C.white,
                  fontSize: 14,
                  fontWeight: 900,
                  textDecoration: "none",
                  boxShadow: "0 16px 38px rgba(13,129,130,0.22)",
                }}
              >
                Request an Appointment
                <IcoArrow size={13} color={C.white} />
              </Link>

              {selectedDoctor.showProfileButton && selectedDoctor.profileLink && (
                <Link
                  to="/doctors/dr-suresh-krishnamurthy"
                  className="doctor-view-profile-link"
                  aria-label={`View ${selectedDoctor.name} full profile`}
                >
                  View Full Profile
                  <IcoArrow size={13} color={C.white} />
                </Link>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function AssociatedDoctors() {
  return (
    <section className="associated-doctors-section">
      <div className="associated-doctors-wrap">
        <FadeIn className="associated-doctors-heading">
          <Tag>Doctors Associated with the Speciality</Tag>
          <h2 className="cardiology-doctors-heading">Meet our <em>cardiology specialists.</em></h2>
        </FadeIn>

        <div className="associated-doctors-grid">
          {doctors.map((doctor, index) => (
            <FadeIn key={doctor.name} delay={index * 70} className="associated-doctor-card">
              <div className="associated-doctor-image">
                <img src={doctor.image} alt={`${doctor.name}, ${doctor.designation}`} />
              </div>
              <div className="associated-doctor-content">
                <span>Cardiology Specialist</span>
                <h3>{doctor.name}</h3>
                <p>{doctor.designation}</p>
                <div className="associated-doctor-meta">
                  <strong>{doctor.experience}</strong>
                  <small>{doctor.qualifications}</small>
                </div>
                <div className="associated-doctor-actions">
                  {doctor.profileLink && (
                    <Link to={doctor.profileLink} className="associated-profile-btn">
                      View Doctor Profile <IcoArrow size={12} color={C.white} />
                    </Link>
                  )}

                  <Link
                    to={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}
                    className="associated-appointment-btn"
                  >
                    Request an Appointment <IcoArrow size={12} color={C.tealDeep} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function MoreCardiologySections() {
  const [open, setOpen] = useState(null);
  const sections = [
    { id: "overview", label: "Department Overview", content: <Overview /> },
    { id: "symptoms", label: "Symptoms to Watch", content: <Symptoms /> },
    { id: "emergency", label: "Emergency Warning Signs", content: <Emergency /> },
    { id: "diagnostics", label: "Diagnostic Facilities", content: <Diagnostics /> },
    { id: "appointment", label: "Appointment Information", content: <FinalCTA /> },
  ];

  return (
    <section className="more-cardiology-sections">
      <div className="more-cardiology-wrap">
        <div className="more-cardiology-heading">
          <h2>
            Explore More <em>Cardiology Information</em>
          </h2>
        </div>

        <div className="more-cardiology-list">
          {sections.map((section) => {
            const isOpen = open === section.id;
            return (
              <div className={`more-cardiology-item${isOpen ? " is-open" : ""}`} key={section.id}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : section.id)}
                  aria-expanded={isOpen}
                >
                  <span>{section.label}</span>
                  <b>{isOpen ? "−" : "+"}</b>
                </button>
                {isOpen && <div className="more-cardiology-content">{section.content}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: FAQ ────────────────────────────────────────────────────────
function FAQ() {
  const [active, setActive] = useState(-1);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const visibleFaqs = showAllFaqs ? faqs : faqs.slice(0, 3);

  return (
    <section
      className="cardiology-light-section faq-section section-dark"
      style={{
        padding: "72px 0",
        background: `linear-gradient(135deg, #0D8182 0%, ${C.tealDark} 100%)`,
      }}
    >
      <div
        style={{
          width: "min(1120px,calc(100% - 40px))",
          margin: "0 auto",
        }}
      >
        <div
          className="faq-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "0.72fr 1.28fr",
            gap: 48,
            alignItems: "start",
          }}
        >
          <FadeIn dir="left">
            <div className="faq-intro-card">
              <Tag light>Heart Smart · FAQs</Tag>

              <h2>
                Common questions about
                <em> cardiac care.</em>
              </h2>

              <p>
                Clear answers about symptoms, tests, emergencies and cardiology
                consultations.
              </p>

              <div className="faq-emergency-note">
                <span />
                <p>
                  Severe chest pain or breathlessness? Call{" "}
                  <strong>080 4905 8810</strong> immediately.
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="faq-preview-column">
            <div className="faq-visible-list">
              {visibleFaqs.map((item, i) => (
                <FadeIn key={item.q} delay={i * 35}>
                  <article className={`faq-item${active === i ? " is-open" : ""}`}>
                    <button
                      type="button"
                      onClick={() => setActive(active === i ? -1 : i)}
                      aria-expanded={active === i}
                    >
                      <span>{item.q}</span>
                      <b>{active === i ? "−" : "+"}</b>
                    </button>

                    {active === i && <p>{item.a}</p>}
                  </article>
                </FadeIn>
              ))}
            </div>

            {faqs.length > 3 && (
              <button
                type="button"
                className="faq-more-button"
                onClick={() => {
                  setShowAllFaqs((value) => !value);
                  setActive(-1);
                }}
                aria-expanded={showAllFaqs}
              >
                <span>{showAllFaqs ? "Show fewer FAQs" : "View more FAQs"}</span>
                <b>{showAllFaqs ? "−" : "+"}</b>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: FINAL CTA ──────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section className="final-cta-section" style={{ padding: "100px 0", position: "relative", overflow: "hidden", background: `linear-gradient(135deg, #FFFFFF 0%, #E8F5F3 54%, rgba(13,129,130,0.12) 100%)` }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <img
          src={ctaImg}
          alt=""
          aria-hidden="true"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", opacity: 0.14, filter: "saturate(0.65)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(3,56,61,0.92), rgba(6,96,104,0.88))" }} />
      </div>

      <div style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <IcoHeart size={40} color={C.gold} />
          <h2 style={{ margin: "20px 0 16px", fontFamily: C.fD, fontSize: "clamp(30px,4.5vw,62px)", color: C.white, lineHeight: 1.04, letterSpacing: "-0.04em", fontWeight: 400 }}>
            Your heart health
            <br />
            <em style={{ fontStyle: "italic", color: C.goldLight }}>matters. Act today.</em>
          </h2>
          <p style={{ maxWidth: 560, margin: "0 auto 38px", color: "rgba(255,255,255,0.82)", fontSize: 17, lineHeight: 1.8 }}>
            Not sure which test you need? Our care team will guide you from your first consultation to long-term cardiac monitoring and support.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <a
              href="/book-appointment"
              className="crd-btn-fill"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                height: 52,
                padding: "0 30px",
                borderRadius: 999,
                background: C.teal,
                color: C.white,
                fontSize: 14,
                fontWeight: 900,
                textDecoration: "none",
              }}
            >
              Request an Appointment
               <IcoArrow size={13} color={C.white} />
            </a>
            <a
              href="tel:08049058810"
              style={{
                display: "inline-flex",
                alignItems: "center",
                height: 52,
                padding: "0 28px",
                borderRadius: 999,
                background: C.white,
                border: `1px solid ${C.border}`,
                color: C.tealDeep,
                fontSize: 14,
                fontWeight: 900,
                textDecoration: "none",
              }}
            >
              Call 080 4905 8810
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── ROOT EXPORT ─────────────────────────────────────────────────────────
export default function CardiologyPage() {
  useCardiologySEO();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const previousScrollRestoration = window.history?.scrollRestoration;
    if (window.history && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const scrollToHero = () => {
      const hero = document.getElementById("cardiology-hero");
      if (hero) {
        hero.scrollIntoView({ block: "start", behavior: "auto" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
    };

    scrollToHero();
    const raf = window.requestAnimationFrame(scrollToHero);
    const timer = window.setTimeout(scrollToHero, 120);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      if (window.history && "scrollRestoration" in window.history && previousScrollRestoration) {
        window.history.scrollRestoration = previousScrollRestoration;
      }
    };
  }, []);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&display=swap" rel="stylesheet" />

      <main
        className="cardiology-page"
        style={{
          width: "100%",
          overflowX: "hidden",
          background: C.white,
          color: C.ink,
          fontFamily: C.fB,
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
      >
        <Hero />
        <AssociatedDoctors />
        <Conditions />
        <Services />
        <FAQ />
        <MoreCardiologySections />
      </main>

      <ContactFooter />

      <style>{`
        .doctor-view-profile-link,
        .doctor-mobile-profile-btn {
          text-decoration: none;
        }

        /* =========================================================
           BASE THEME
           Excelcare brand palette: teal #0D8182, deep teal #0D8182,
           supporting teal #0D8182, gold #D7B56D, light teal #E8F5F3
           ========================================================= */
        :root { --excel-teal: #0D8182; --excel-white: #ffffff; --excel-soft: #F7FBFA; --excel-danger: #d93636; }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
        html, body { overflow-x: hidden; }

        .cardiology-page {
          width: 100%;
          min-width: 0;
          overflow-x: clip;
          background: #FFFFFF !important;
          color: #0D8182;
          font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .cardiology-page *, .cardiology-page *::before, .cardiology-page *::after { box-sizing: border-box; min-width: 0; }
        .cardiology-page img, .cardiology-page video, .cardiology-page svg { max-width: 100%; }
        .cardiology-page section { background-color: transparent; }

        @keyframes hbPulse { 0%,100% { opacity:.5; transform:scale(.85); } 50% { opacity:1; transform:scale(1.15); } }
        @keyframes heartBeat { 0%, 100% { transform: scale(1); } 18% { transform: scale(1.08); } 34% { transform: scale(.98); } 48% { transform: scale(1.05); } }
        @keyframes heartFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes orbitSpin { to { transform: rotate(360deg); } }

        /* ── Section backgrounds: two flavours only ──────────────── */
        /* 1) Hero + Final CTA + FAQ = teal/deep-teal (dark), white text  */
        .cardiology-hero-section {
          min-height: clamp(620px, 86svh, 900px);
          display: flex;
          align-items: center;
          overflow: hidden;
          background:
            radial-gradient(circle at 82% 16%, rgba(215,181,109,0.18), transparent 28%),
            radial-gradient(circle at 18% 12%, rgba(255,255,255,0.12), transparent 30%),
            linear-gradient(135deg, #0D8182 0%, #178F90 56%, #36A6A7 100%) !important;
        }
        .final-cta-section {
          background: linear-gradient(135deg, #0D8182 0%, #178F90 60%, #36A6A7 100%) !important;
        }
        .section-dark.faq-section {
          background: linear-gradient(135deg, #0D8182 0%, rgba(13,129,130,.90) 100%) !important;
        }

        .cardiology-hero-section, .cardiology-hero-section *,
        .final-cta-section, .final-cta-section *,
        .section-dark.faq-section h2, .section-dark.faq-section h2 span,
        .section-dark.faq-section h3, .section-dark.faq-section h4 {
          color: #FFFFFF;
        }
        .cardiology-hero-section h1 em, .final-cta-section h2 em,
        .section-dark.faq-section h2 em {
          color: #F1DCA8 !important;
        }
        .cardiology-hero-section p, .final-cta-section p,
        .section-dark.faq-section p, .section-dark.faq-section span {
          color: rgba(255,255,255,0.86);
        }
        .cardiology-hero-section .hero-stats > div,
        .cardiology-hero-section .hero-stats > div * {
          color: #0D8182;
        }
        .cardiology-hero-section .hero-stats > div span { color: #0D8182; }

        /* 2) Every other section = light teal-wash background, dark ink text */
        .cardiology-light-section {
          background:
            radial-gradient(circle at 10% 8%, rgba(13,129,130,0.06), transparent 28%),
            linear-gradient(135deg, #FFFFFF 0%, #F7FBFA 52%, #E8F5F3 100%) !important;
        }
        .cardiology-light-section h1, .cardiology-light-section h2,
        .cardiology-light-section h3, .cardiology-light-section h4,
        .cardiology-light-section strong {
          color: #0D8182;
        }
        .cardiology-light-section h2 em, .cardiology-light-section h3 em {
          color: #0D8182;
        }
        .cardiology-light-section p, .cardiology-light-section li {
          color: #4A6B67;
        }
        .cardiology-light-section span { color: #0D8182; }

        /* ── Shared glass / card surfaces ─────────────────────────── */
        .glass-panel, .inner-contrast-panel, .glossy-panel, .shine-card, .doctor-mini-card {
          position: relative;
          overflow: hidden;
        }
        .inner-contrast-panel {
          background: linear-gradient(135deg, #FFFFFF 0%, #F7FBFA 55%, #E8F5F3 100%) !important;
          border: 1px solid rgba(13,129,130,0.18) !important;
          box-shadow: 0 24px 64px rgba(13,129,130,0.10) !important;
        }
        .shine-card > *, .glossy-panel > * { position: relative; z-index: 1; }
        .shine-card:hover, .doctor-mini-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 24px 64px rgba(6,96,104,.18) !important;
        }
        .section-image { display: block; min-height: 100%; }

        /* =========================================================
           GENERAL-MEDICINE-STYLE EYEBROWS
           Simple line + uppercase label. No pill/tag background.
        ========================================================= */
        .cardiology-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
          font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          font-size: 11px;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          opacity: 1 !important;
          visibility: visible !important;
        }

        .cardiology-eyebrow::before {
          content: "";
          width: 28px;
          height: 1px;
          flex: 0 0 28px;
          background: currentColor;
        }

        .cardiology-eyebrow.light {
          color: #F1DCA8 !important;
          -webkit-text-fill-color: #F1DCA8 !important;
        }

        .cardiology-eyebrow.light::before {
          background: #F1DCA8;
        }

        @media (max-width: 640px) {
          .cardiology-eyebrow {
            gap: 8px;
            margin-bottom: 9px;
            font-size: 8.5px;
            letter-spacing: 1.25px;
          }

          .cardiology-eyebrow::before {
            width: 24px;
            flex-basis: 24px;
          }
        }

        .crd-btn-fill { transition: transform .2s ease, box-shadow .2s ease, background .2s; }
        .crd-btn-fill:hover { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(6,96,104,0.3); }
        .crd-btn-ghost { transition: background .2s ease; }
        .crd-btn-ghost:hover { background: rgba(255,255,255,0.20) !important; }
        .cardiology-hero-section .crd-btn-fill { background: #FFFFFF !important; color: #0D8182 !important; }
        .cardiology-hero-section .crd-btn-fill svg { stroke: #0D8182 !important; }
        .cardiology-hero-section .crd-btn-ghost {
          background: rgba(255,255,255,0.16) !important;
          border-color: rgba(255,255,255,0.42) !important;
          color: #FFFFFF !important;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }

        /* ── HERO video panel ─────────────────────────────────────── */
        .hero-video-stage { position: relative; width: min(100%, 590px); margin-left: auto; transform: translateY(-24px); }
        .hero-video-card { position: relative; overflow: hidden; border-radius: clamp(30px, 4vw, 54px); min-height: clamp(420px, 52vw, 650px); isolation: isolate; }
        .hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; transform: scale(1.02); }
        .hero-video-overlay { position: absolute; inset: 0; z-index: 1; background: linear-gradient(180deg, rgba(6,96,104,.04), rgba(6,96,104,.72)); }
        .hero-video-shine { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(circle at 24% 14%, rgba(255,255,255,.16), transparent 28%); }
        .hero-video-glow { position: absolute; border-radius: 999px; filter: blur(10px); pointer-events: none; background: radial-gradient(circle, rgba(255,255,255,.18), transparent 68%); }
        .hero-video-glow-one { width: 72%; aspect-ratio: 1; right: -10%; top: -12%; }
        .hero-video-glow-two { width: 58%; aspect-ratio: 1; left: -12%; bottom: -14%; }
        .hero-video-badge { position: absolute; z-index: 3; left: 24px; right: 24px; bottom: 24px; padding: clamp(18px, 2.4vw, 26px); border-radius: 28px; background: rgba(6,96,104,0.34) !important; border: 1px solid rgba(255,255,255,0.28) !important; backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); }
        .hero-video-badge span, .hero-video-mini span { display: block; color: rgba(255,255,255,.86); font-size: 10px; font-weight: 900; letter-spacing: .13em; text-transform: uppercase; }
        .hero-video-badge strong { display: block; margin-top: 8px; color: #fff; font-family: "DM Serif Display","Playfair Display",Georgia,serif; font-size: clamp(25px, 3vw, 40px); line-height: 1.05; font-weight: 400; }
        .hero-video-mini { position: absolute; z-index: 4; top: 24px; right: 24px; display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 999px; background: rgba(6,96,104,0.4) !important; border: 1px solid rgba(255,255,255,0.28) !important; }
        .hero-video-mini strong { display: block; margin-top: 2px; color: #fff; font-size: 12px; line-height: 1.2; }

        /* ── Interactive heart panel (always a dark teal card) ────── */
        .overview-heart-feature {
          position: relative; overflow: hidden; border-radius: 42px; min-height: 520px; display: grid; place-items: center;
          background:
            radial-gradient(circle at 50% 38%, rgba(255,255,255,.16), transparent 36%),
            radial-gradient(circle at 76% 18%, rgba(255,255,255,.10), transparent 28%),
            linear-gradient(135deg, #0D8182 0%, #0D8182 58%, #0D8182 100%) !important;
          border: 1px solid rgba(255,255,255,.24) !important;
          box-shadow: 0 34px 96px rgba(1,50,56,.30), inset 0 1px 0 rgba(255,255,255,.20) !important;
        }
        .interactive-heart-wrap {
          position: relative; min-height: clamp(380px, 48vw, 560px); width: min(100%, 560px); margin: 0 auto;
          display: grid; place-items: center; transform: scale(.92);
        }
        .heart-glow { position: absolute; border-radius: 999px; filter: blur(10px); pointer-events: none; }
        .heart-glow-one { width: 76%; aspect-ratio: 1; background: radial-gradient(circle, rgba(241,220,168,.22), transparent 66%); }
        .heart-glow-two { width: 54%; aspect-ratio: 1; background: radial-gradient(circle, rgba(112,183,191,.20), transparent 68%); transform: translate(18%, 16%); }
        .hero-heart-main {
          width: clamp(230px, 30vw, 360px); height: clamp(230px, 30vw, 360px); border-radius: 50%;
          border: 1px solid rgba(255,255,255,.24);
          background: radial-gradient(circle at 35% 25%, rgba(255,255,255,.26), transparent 24%), linear-gradient(135deg, #D7B56D, #F1DCA8);
          box-shadow: 0 40px 110px rgba(0,0,0,.34), 0 0 90px rgba(215,181,109,.34), inset 0 2px 0 rgba(255,255,255,.35);
          display: grid; place-items: center; cursor: pointer; position: relative; z-index: 3;
          animation: heartFloat 4.2s ease-in-out infinite; transition: transform .28s ease, box-shadow .28s ease;
        }
        .hero-heart-main:hover { transform: translateY(-8px) scale(1.02); }
        .heart-click-label { position: absolute; top: 11%; right: 15%; padding: 7px 11px; border-radius: 999px; background: rgba(3,56,61,.32); color: #ffffff; font-size: 10px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; }
        .hero-heart-svg { width: 68%; fill: #0D8182; filter: drop-shadow(0 20px 35px rgba(1,50,56,.32)); animation: heartBeat 1.45s ease-in-out infinite; }
        .heart-ecg { position: absolute; width: 72%; left: 14%; top: 46%; opacity: .96; }
        .heart-orbit { position: absolute; border-radius: 50%; border: 1px solid rgba(255,255,255,.24); box-shadow: 0 0 60px rgba(255,255,255,.12); pointer-events: none; }
        .orbit-one { width: clamp(310px, 38vw, 470px); height: clamp(310px, 38vw, 470px); animation: orbitSpin 14s linear infinite; }
        .orbit-two { width: clamp(245px, 29vw, 350px); height: clamp(245px, 29vw, 350px); border-color: rgba(241,220,168,.24); animation: orbitSpin 10s linear infinite reverse; }
        .heart-info-card {
          position: absolute; right: 0; bottom: 8%; z-index: 4; width: min(210px, 44vw); padding: 20px; border-radius: 24px;
          background: rgba(3,56,61,.74); border: 1px solid rgba(255,255,255,.28);
          box-shadow: 0 28px 70px rgba(1,50,56,.30); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
        }
        .heart-info-card span { color: #F1DCA8; font-size: 10px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; }
        .heart-info-card strong { display: block; margin-top: 8px; font-family: "DM Serif Display","Playfair Display",Georgia,serif; font-size: clamp(30px, 4vw, 42px); line-height: 1; color: #ffffff; font-weight: 400; }
        .heart-info-card strong small { margin-left: 4px; font-size: .42em; font-family: "DM Sans",sans-serif; font-weight: 900; color: #F1DCA8; }
        .heart-info-card h4 { margin: 8px 0 5px; color: #ffffff; font-size: 14px; line-height: 1.25; }
        .heart-info-card p { margin: 0; color: rgba(255,255,255,.86); font-size: 12.5px; line-height: 1.55; }
        .heart-chip {
          position: absolute; z-index: 4; padding: 10px 15px; border-radius: 999px;
          background: rgba(255,255,255,.16); border: 1px solid rgba(255,255,255,.34); color: #ffffff;
          font-size: 12px; font-weight: 900; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
          cursor: pointer; box-shadow: 0 16px 38px rgba(0,0,0,.16); user-select: none;
        }
        .chip-one { top: 12%; left: 4%; }
        .chip-two { top: 22%; right: 0; }
        .chip-three { bottom: 17%; left: 0; }

        /* ── Risk checker: always a dark teal / red card, always white text ── */
        .dark-risk-card, .dark-risk-card.glossy-panel {
          background: linear-gradient(135deg, #0D8182 0%, rgba(13,129,130,.90) 100%) !important;
        }
        .dark-risk-card.risk-alert-red { background: linear-gradient(135deg, #7A0C0C 0%, #B71C1C 100%) !important; }
        .dark-risk-card h3, .dark-risk-card p, .dark-risk-card span,
        .dark-risk-card strong:not([style*="d93636"]), .dark-risk-card small {
          color: #FFFFFF;
        }
        .dark-risk-card strong[style*="d93636"] { color: #ff5252; }
        .risk-option-card:not(.risk-option-card-active) {
          background: #F7FBFA !important;
          border-color: rgba(13,129,130,0.18) !important;
        }
        .risk-option-card:not(.risk-option-card-active) .risk-option-label { color: #0D8182 !important; }
        .risk-option-card-active { background: #0D8182 !important; }
        .risk-alert-red .risk-option-card-active { background: linear-gradient(135deg, #6F0A0A 0%, #8B1111 100%) !important; }
        .risk-option-card-active .risk-option-label { color: #FFFFFF !important; }
        .dark-risk-card a, .dark-risk-card a * { color: #0D8182 !important; }
        .risk-alert-red .risk-book-btn, .risk-alert-red .risk-book-btn * { color: #B71C1C !important; }
        .risk-percent-circle { display: grid; place-items: center; overflow: visible; }

        /* ── Symptoms: image caption stays white regardless of light-section rule ── */
        .symptoms-compact-grid .glossy-panel h3,
        .symptoms-compact-grid .glossy-panel p {
          color: #FFFFFF !important;
        }
        .symptom-option-card:not(.is-active) span { color: #0D8182 !important; }
        .symptom-option-card:not(.is-active) span:last-child { color: #0D8182 !important; }
        .symptom-option-card.is-active span { color: #FFFFFF !important; }
        .symptom-option-card.is-active span:last-child { color: #F1DCA8 !important; }

        /* ── Diagnostics content card: dark teal card, white text ── */
        .diagnostics-content-card {
          background: linear-gradient(145deg, #0D8182 0%, rgba(13,129,130,.88) 100%) !important;
          border-color: rgba(255,255,255,0.18) !important;
        }
        .diagnostics-content-card .diagnostics-title,
        .diagnostics-content-card .diagnostics-title * ,
        .diagnostics-content-card .diagnostics-intro {
          color: #FFFFFF !important;
        }
        .diagnostics-content-card .diagnostics-title em { color: #F1DCA8 !important; }
        .diagnostic-option { background: rgba(255,255,255,0.08) !important; border-color: rgba(255,255,255,0.18) !important; }
        .diagnostic-option strong, .diagnostic-option span { color: #FFFFFF !important; }
        .diagnostic-option.is-active { background: rgba(255,255,255,0.20) !important; }

        /* ── Doctor "selected doctor" card: dark teal card, white text ── */
        .doctor-detail-grid > div:first-child { background: linear-gradient(145deg, #0D8182, #0D8182) !important; }
        .doctor-detail-grid > div:first-child h3,
        .doctor-detail-grid > div:first-child p,
        .doctor-detail-grid > div:first-child span,
        .doctor-detail-grid > div:first-child strong {
          color: #FFFFFF !important;
        }
        .doctor-mini-card strong { color: #0D8182; }
        .doctor-mini-card span { color: #0D8182; }
        .doctor-view-profile-disabled,
        .doctor-view-profile-link {
          min-height: 50px;
          padding: 0 24px;
          border: none;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: #D7B56D;
          color: #FFFFFF;
          font-family: "DM Sans", sans-serif;
          font-size: 13px;
          font-weight: 900;
          cursor: pointer;
          pointer-events: auto;
          text-decoration: none;
          box-shadow: 0 15px 34px rgba(215,181,109,0.26);
          width: auto;
          position: relative;
          z-index: 5;
          transition:
            transform 180ms ease,
            background 180ms ease,
            box-shadow 180ms ease;
        }

        .doctor-view-profile-link:hover {
          transform: translateY(-2px);
          background: #C5A257;
          box-shadow: 0 19px 40px rgba(215,181,109,0.34);
        }

        /* ── FAQ items on dark bg ─────────────────────────────────── */
        .faq-grid { color: #FFFFFF; }
        .faq-grid > div:last-child button, .faq-grid > div:last-child button * { color: #FFFFFF !important; }

        /* ── Floating appointment corner ─────────────────────────── */
        .quick-appointment-panel { background: rgba(255,255,255,0.97) !important; border-color: rgba(13,129,130,0.18) !important; box-shadow: 0 26px 70px rgba(3,56,61,0.20) !important; }
        .quick-appointment-content h4, .quick-appointment-content strong { color: #0D8182 !important; }
        .quick-appointment-content p { color: #4A6B67 !important; }
        .quick-appointment-content .crd-btn-fill { background: #0D8182 !important; color: #FFFFFF !important; }

        /* ── Emergency signs list, services, conditions cards ────── */
        .services-grid article { background: #FFFFFF; border: 1px solid rgba(13,129,130,0.18); }
        .services-grid article:nth-child(even) { background: #F7FBFA; }
        .services-grid article h3 { color: #0D8182; }
        .services-grid article p { color: #4A6B67; }

        /* =========================================================
           RESPONSIVE — desktop / laptop / tablet / phone / touch
           ========================================================= */
        @media (max-width: 1280px) {
          .conditions-grid, .services-grid { grid-template-columns: repeat(3, minmax(0,1fr)) !important; }
          .symptom-pill-grid { grid-template-columns: repeat(3, minmax(0,1fr)) !important; }
          .hero-video-card { width: min(100%, 560px) !important; }
        }
        @media (max-width: 1100px) {
          .cardiology-hero-section { min-height: auto !important; }
          .hero-clinical-grid, .overview-grid, .emergency-grid, .diag-grid-outer,
          .doctor-detail-grid, .risk-checker-grid, .faq-grid, .symptoms-compact-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-video-stage { width: min(100%, 680px) !important; margin: 0 auto !important; }
          .overview-heart-feature { max-width: 620px !important; margin: 0 auto !important; }
          .conditions-grid, .services-grid, .doctor-list-grid { grid-template-columns: repeat(2, minmax(0,1fr)) !important; }
          .symptom-pill-grid, .risk-question-grid { grid-template-columns: repeat(2, minmax(0,1fr)) !important; }
          .overview-heart-feature .interactive-heart-wrap { transform: scale(.86); }
          .floating-appt { right: 18px !important; bottom: calc(18px + env(safe-area-inset-bottom)) !important; }
        }
        @media (max-width: 900px) {
          .hero-stats, .overview-stats { grid-template-columns: repeat(2, minmax(0,1fr)) !important; }
          .conditions-grid, .services-grid, .doctor-list-grid { grid-template-columns: 1fr 1fr !important; }
          .risk-question-grid, .symptom-pill-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 820px) {
          .doctor-list-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 760px) {
          html, body, main { width: 100% !important; max-width: 100% !important; overflow-x: hidden !important; }
          section { max-width: 100vw !important; overflow-x: hidden !important; scroll-margin-top: 76px; }
          .cardiology-hero-section { min-height: auto !important; align-items: flex-start !important; }
          .cardiology-hero-section h1 { font-size: clamp(38px, 12vw, 54px) !important; line-height: 1.02 !important; }
          .cardiology-hero-section .crd-btn-fill, .cardiology-hero-section .crd-btn-ghost { width: 100% !important; min-height: 52px !important; }
          .hero-stats, .overview-stats, .conditions-grid, .services-grid,
          .symptom-pill-grid, .risk-question-grid, .doctor-list-grid {
            grid-template-columns: 1fr !important;
          }
          .inner-contrast-panel { width: calc(100% - 8px); padding: 20px !important; border-radius: 26px !important; }
          .overview-heart-feature { min-height: auto !important; }
          .interactive-heart-wrap { min-height: 420px !important; transform: scale(.9); }
          .heart-chip { position: relative !important; inset: auto !important; display: inline-flex !important; margin: 6px !important; }
          .heart-info-card { position: relative !important; inset: auto !important; margin: 16px auto 0 !important; width: 100% !important; text-align: center; }
          .dark-risk-card > div:last-child { padding: 22px !important; }
          .dark-risk-card > div:last-child > div:first-child { display: block !important; margin-bottom: 18px !important; }
          .risk-percent-circle { position: relative !important; inset: auto !important; width: 60px !important; height: 60px !important; margin: 10px 0 !important; }
          .risk-percent-value { font-size: 20px !important; }
          .risk-title-force { font-size: clamp(28px, 8.5vw, 34px) !important; }
          .risk-intro-force { font-size: 13.5px !important; }
          .risk-option-card { min-height: 58px !important; padding: 13px 16px !important; }
          .risk-book-btn { width: 100%; justify-content: center; }
          .hero-video { min-height: 280px !important; }
          .hero-video-badge, .hero-video-mini { position: relative !important; left: auto !important; right: auto !important; bottom: auto !important; top: auto !important; margin: 12px !important; }
          .symptoms-compact-grid .glossy-panel { min-height: 300px !important; }
          .section-image { min-height: 300px !important; }
          .doctor-view-profile-disabled,
        .doctor-view-profile-link { width: 100%; }
          .floating-appt { display: none !important; }
        }
        @media (max-width: 520px) {
          .inner-contrast-panel { padding: 16px !important; border-radius: 22px !important; }
          .cardiology-hero-section h1 { font-size: 34px !important; }
        }
        @media (hover: none) and (pointer: coarse) {
          .cardiology-page a, .cardiology-page button { min-height: 44px; }
          .shine-card:hover, .doctor-mini-card:hover { transform: none !important; }
        }
        @supports (-webkit-touch-callout: none) {
          .cardiology-hero-section { min-height: -webkit-fill-available; }
          .glass-panel, .inner-contrast-panel, .glossy-panel { -webkit-backdrop-filter: blur(14px); }
        }

        @media (max-width: 768px) {
          .hero-video-card {
            min-height: 420px;
          }

          .hero-video-badge {
            position: absolute !important;
            top: auto !important;
            right: 14px !important;
            bottom: 88px !important;
            left: 14px !important;
            width: auto !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 16px 18px !important;
            border-radius: 22px !important;
          }

          .hero-video-badge strong {
            margin-top: 6px !important;
            font-size: clamp(21px, 6.4vw, 28px) !important;
            line-height: 1.08 !important;
          }

          .hero-video-mini {
            position: absolute !important;
            top: auto !important;
            right: 14px !important;
            bottom: 16px !important;
            left: 14px !important;
            width: auto !important;
            max-width: none !important;
            min-height: 58px;
            margin: 0 !important;
            padding: 12px 15px !important;
            border-radius: 20px !important;
          }

          .hero-video-overlay {
            background: linear-gradient(
              180deg,
              rgba(3,56,61,0.04) 24%,
              rgba(3,56,61,0.30) 58%,
              rgba(3,56,61,0.90) 100%
            ) !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cardiology-page *, .cardiology-page *::before, .cardiology-page *::after {
            animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important; scroll-behavior: auto !important;
          }
        }
        @supports (padding-bottom: env(safe-area-inset-bottom)) {
          main > section:last-child { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
        }
      
        /* =========================================================
           OVERVIEW MOBILE ORDER
           Desktop: interactive visual first, content second.
           Tablet/mobile: Department Overview content first.
           ========================================================= */

        .cardiology-page .overview-visual-column {
          order: 1;
        }

        .cardiology-page .overview-content-column {
          order: 2;
        }

        @media (max-width: 1100px) {
          .cardiology-page .overview-grid {
            display: grid !important;
            grid-template-columns: 1fr !important;
          }

          .cardiology-page .overview-content-column {
            order: 1 !important;
          }

          .cardiology-page .overview-visual-column {
            order: 2 !important;
          }

          .cardiology-page .overview-content-column > div {
            width: 100%;
          }

          .cardiology-page .overview-visual-column {
            width: 100%;
            margin-top: 6px;
          }
        }

        @media (max-width: 640px) {
          .cardiology-page .overview-grid {
            gap: 28px !important;
          }

          .cardiology-page .overview-content-column {
            text-align: left;
          }

          .cardiology-page .overview-content-column h2 {
            font-size: clamp(32px, 10vw, 44px) !important;
            line-height: 1.04 !important;
          }

          .cardiology-page .overview-content-column p {
            font-size: 15px !important;
            line-height: 1.75 !important;
          }

          .cardiology-page .overview-content-column .overview-stats {
            margin-top: 8px;
          }

          .cardiology-page .overview-heart-feature {
            width: 100%;
          }
        }

        /* =========================================================
           MOBILE SECTION ORDER
           Desktop: Overview → Risk Checker → Conditions.
           Tablet/mobile: Overview → Conditions → Risk Checker.
           ========================================================= */

        .cardiology-page .risk-checker-desktop {
          display: block;
        }

        .cardiology-page .risk-checker-mobile {
          display: none;
        }

        @media (max-width: 1100px) {
          .cardiology-page .risk-checker-desktop {
            display: none !important;
          }

          .cardiology-page .risk-checker-mobile {
            display: block !important;
          }
        }

        @media (max-width: 640px) {
          .cardiology-page .risk-checker-mobile {
            width: min(100% - 28px, 100%) !important;
            margin-top: 28px !important;
          }
        }

        /* =========================================================
           HIDE INTERACTIVE HEART ON MOBILE
           Visible on tablet and desktop, hidden on phones.
           ========================================================= */

        @media (max-width: 640px) {
          .cardiology-page .overview-visual-column,
          .cardiology-page .overview-heart-feature,
          .cardiology-page .interactive-heart-wrap {
            display: none !important;
          }

          .cardiology-page .overview-grid {
            gap: 0 !important;
          }

          .cardiology-page .overview-content-column {
            margin-bottom: 0 !important;
          }
        }

        /* =========================================================
           COMPACT DOCTOR PROFILE ON MOBILE
           Desktop/tablet keep the complete profile.
           Phones show only image, name, designation, compact tags,
           and a disabled View Full Profile button.
           ========================================================= */

        .cardiology-page .doctor-mobile-compact {
          display: none;
        }

        @media (max-width: 640px) {
          .cardiology-page .doctor-section {
            padding: 64px 0 !important;
          }

          .cardiology-page .doctor-section > .inner-contrast-panel {
            padding: 22px 16px !important;
          }

          .cardiology-page .doctor-section .doctor-desktop-only {
            display: none !important;
          }

          .cardiology-page .doctor-mobile-compact {
            display: block !important;
          }

          .cardiology-page .doctor-mobile-card {
            overflow: hidden;
            border: 1px solid rgba(13,129,130,0.18);
            border-radius: 26px;
            background:
              linear-gradient(
                180deg,
                #FFFFFF 0%,
                #F7FBFA 54%,
                #E8F5F3 100%
              );
            box-shadow: 0 18px 46px rgba(13,129,130,0.12);
          }

          .cardiology-page .doctor-mobile-image-wrap {
            position: relative;
            height: 250px;
            overflow: hidden;
            background: #E8F5F3;
          }

          .cardiology-page .doctor-mobile-image-wrap::after {
            content: "";
            position: absolute;
            inset: auto 0 0;
            height: 34%;
            background:
              linear-gradient(
                180deg,
                transparent,
                rgba(3,56,61,0.30)
              );
            pointer-events: none;
          }

          .cardiology-page .doctor-mobile-image {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
            object-position: center top;
          }

          .cardiology-page .doctor-mobile-content {
            padding: 22px 18px 20px;
          }

          .cardiology-page .doctor-mobile-label {
            display: block;
            margin-bottom: 8px;
            color: #0D8182 !important;
            -webkit-text-fill-color: #0D8182 !important;
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1.2px;
            text-transform: uppercase;
          }

          .cardiology-page .doctor-mobile-content h3 {
            margin: 0;
            color: #0D8182 !important;
            -webkit-text-fill-color: #0D8182 !important;
            font-family: "DM Serif Display", Georgia, serif;
            font-size: 30px;
            font-weight: 400;
            line-height: 1.06;
          }

          .cardiology-page .doctor-mobile-content > p {
            margin: 9px 0 16px;
            color: #4A6B67 !important;
            -webkit-text-fill-color: #4A6B67 !important;
            font-size: 13px;
            font-weight: 700;
            line-height: 1.55;
          }

          .cardiology-page .doctor-mobile-tags {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
            margin-bottom: 18px;
          }

          .cardiology-page .doctor-mobile-tags span {
            min-height: 38px;
            padding: 8px 9px;
            border: 1px solid rgba(13,129,130,0.16);
            border-radius: 12px;
            display: flex;
            align-items: center;
            background: rgba(13,129,130,0.07);
            color: #0D8182 !important;
            -webkit-text-fill-color: #0D8182 !important;
            font-size: 10.5px;
            font-weight: 800;
            line-height: 1.3;
          }

          .cardiology-page .doctor-mobile-profile-btn {
            width: 100%;
            min-height: 50px;
            padding: 0 20px;
            border: none;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            background: #D7B56D;
            color: #FFFFFF !important;
            -webkit-text-fill-color: #FFFFFF !important;
            font-family: "DM Sans", sans-serif;
            font-size: 13px;
            font-weight: 900;
            cursor: pointer;
            pointer-events: auto;
            text-decoration: none;
            box-shadow: 0 14px 32px rgba(215,181,109,0.26);
            position: relative;
            z-index: 5;
          }

          .cardiology-page .doctor-mobile-profile-btn svg {
            stroke: #FFFFFF !important;
          }
        }

        @media (max-width: 390px) {
          .cardiology-page .doctor-mobile-image-wrap {
            height: 225px;
          }

          .cardiology-page .doctor-mobile-tags {
            grid-template-columns: 1fr;
          }
        }

        /* FINAL COMPACT PAGE STRUCTURE — all screen sizes. */
        .associated-doctors-section {
          padding: 54px 20px;
          background: linear-gradient(135deg, #ffffff, #E8F5F3);
        }

        .associated-doctors-wrap,
        .more-cardiology-wrap {
          width: min(1080px, 100%);
          margin: 0 auto;
        }

        .associated-doctors-heading,
        .more-cardiology-heading {
          margin-bottom: 24px;
          text-align: center;
        }

        .associated-doctors-heading h2,
        .more-cardiology-heading h2 {
          margin: 0;
          color: #0D8182;
          font-family: ${C.fD};
          font-size: clamp(30px, 4vw, 48px);
          font-weight: 400;
          line-height: 1.05;
        }

        .associated-doctors-heading h2 em,
        .more-cardiology-heading h2 em {
          color: #0D8182;
          font-style: italic;
        }

        .associated-doctors-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .associated-doctor-card {
          min-width: 0;
          display: grid;
          grid-template-columns: minmax(150px, 36%) minmax(0, 64%);
          min-height: 260px;
          overflow: hidden;
          border: 1px solid rgba(13,129,130,.18);
          border-top: 4px solid #D7B56D;
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 18px 44px rgba(13,129,130,.12);
        }

        .associated-doctor-image {
          min-height: 260px;
          overflow: hidden;
          background: #E8F5F3;
        }

        .associated-doctor-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
        }

        .associated-doctor-content {
          min-width: 0;
          display: flex;
          flex-direction: column;
          padding: 22px 20px;
        }

        .associated-doctor-content > span {
          color: #0D8182;
          font-size: 8.5px;
          font-weight: 900;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .associated-doctor-content h3 {
          margin: 8px 0 5px;
          color: #0D8182;
          font-family: ${C.fD};
          font-size: 24px;
          font-weight: 400;
          line-height: 1.08;
        }

        .associated-doctor-content > p {
          margin: 0;
          color: #4A6B67;
          font-size: 12px;
          font-weight: 800;
          line-height: 1.45;
        }

        .associated-doctor-meta {
          display: grid;
          gap: 4px;
          margin-top: 12px;
        }

        .associated-doctor-meta strong {
          color: #9a721e;
          font-size: 12px;
        }

        .associated-doctor-meta small {
          color: #4A6B67;
          font-size: 10.5px;
          line-height: 1.4;
          display: -webkit-box;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }

        .associated-doctor-actions {
          margin-top: auto;
          padding-top: 13px;
        }

        .associated-profile-btn {
          min-height: 40px;
          padding: 8px 14px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          background: #0D8182;
          color: #ffffff;
          font-size: 10.5px;
          font-weight: 900;
          text-decoration: none;
        }

        .associated-doctor-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .associated-appointment-btn {
          min-height: 40px;
          padding: 8px 14px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border: 1px solid rgba(215,181,109,.7);
          background: #D7B56D;
          color: #0D8182;
          font-size: 10.5px;
          font-weight: 900;
          text-decoration: none;
        }


        .treatment-points-header {
          max-width: 720px;
          margin-bottom: 30px;
        }

        .treatment-points-header h2 {
          margin: 0;
          color: #0D8182;
          font-family: ${C.fD};
          font-size: clamp(30px, 4vw, 52px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -.03em;
        }

        .treatment-points-header h2 em {
          color: #0D8182;
          font-style: italic;
        }

        .treatment-points-header > p {
          max-width: 620px;
          margin: 14px 0 0;
          color: #4A6B67;
          font-size: 14px;
          line-height: 1.7;
        }

        .treatment-points-list {
          display: grid;
          gap: 10px;
        }

        .treatment-point-row {
          min-height: 88px;
          display: grid;
          grid-template-columns: 56px minmax(0, 1fr) 64px;
          align-items: stretch;
          overflow: hidden;
          border: 1px solid rgba(13,129,130,.18);
          border-radius: 14px;
          background: #ffffff;
          box-shadow: 0 12px 30px rgba(13,129,130,.08);
          transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
        }

        .treatment-point-row:hover {
          transform: translateY(-3px);
          border-color: rgba(215,181,109,.72);
          box-shadow: 0 20px 42px rgba(13,129,130,.14);
        }

        .treatment-point-icon {
          display: grid;
          place-items: center;
          background: linear-gradient(180deg, #E8F5F3, #D8EFEC);
          border-right: 1px solid rgba(13,129,130,.14);
        }

        .treatment-point-copy {
          min-width: 0;
          display: flex;
          align-items: center;
          padding: 16px 20px;
        }

        .treatment-point-copy > div {
          min-width: 0;
          width: 100%;
        }

        .treatment-point-index {
          color: #D7B56D;
          font-family: ${C.fD};
          font-size: 20px;
          line-height: 1;
        }

        .treatment-point-copy h3 {
          margin: 0 0 5px;
          color: #0D8182;
          font-family: ${C.fB};
          font-size: 15px;
          font-weight: 900;
          line-height: 1.3;
        }

        .treatment-point-copy p {
          margin: 0;
          color: #557171;
          font-size: 12.5px;
          line-height: 1.55;
        }

        .treatment-point-accent {
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, #0D8182, #0D8182);
          border-left: 1px solid rgba(255,255,255,.16);
        }

        .treatment-point-accent span {
          color: #F1DCA8;
          font-family: ${C.fD};
          font-size: 20px;
          line-height: 1;
          font-weight: 400;
        }

        .treatment-more-wrap {
          display: flex;
          justify-content: center;
          margin-top: 22px;
        }

        .treatment-more-button {
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 20px;
          border: 1px solid rgba(13,129,130,.2);
          border-radius: 999px;
          background: #0D8182;
          color: #ffffff;
          font: 900 12px ${C.fB};
          cursor: pointer;
          box-shadow: 0 12px 28px rgba(13,129,130,.18);
        }

        .treatment-more-button .treatment-more-label {
          display: inline-block !important;
          color: #ffffff !important;
          -webkit-text-fill-color: #ffffff !important;
          opacity: 1 !important;
          visibility: visible !important;
          white-space: nowrap;
          font-family: ${C.fB};
          font-size: 12px;
          font-weight: 900;
          line-height: 1.2;
          letter-spacing: .02em;
        }

        .treatment-more-button b {
          width: 25px;
          height: 25px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(255,255,255,.14);
          color: #D7B56D;
          font-size: 18px;
          font-weight: 400;
        }

        @media (max-width: 640px) {
          .services-section {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          .treatment-points-shell {
            width: calc(100% - 24px) !important;
          }

          .treatment-points-header {
            margin-bottom: 18px !important;
          }

          .treatment-points-header h2 {
            font-size: 31px !important;
          }

          .treatment-points-header > p {
            margin-top: 9px !important;
            font-size: 12.5px !important;
            line-height: 1.5 !important;
          }

          .treatment-points-list {
            gap: 8px !important;
          }

          .treatment-point-row {
            min-height: 76px !important;
            grid-template-columns: 42px minmax(0,1fr) 44px !important;
            border-radius: 12px !important;
          }

          .treatment-point-copy {
            display: flex !important;
            align-items: center !important;
            padding: 12px 12px !important;
          }

          .treatment-point-copy > div {
            min-width: 0 !important;
            width: 100% !important;
          }

          .treatment-point-copy h3 {
            margin: 0 !important;
            font-size: 13.5px !important;
            line-height: 1.28 !important;
            letter-spacing: -0.01em !important;
          }

          .treatment-point-copy p {
            display: none !important;
          }

          .treatment-point-accent span {
            font-size: 16px !important;
          }

          .treatment-more-wrap {
            margin-top: 16px !important;
          }

          .treatment-more-button {
            width: 100% !important;
            min-height: 46px !important;
            padding: 0 16px !important;
            font-size: 11px !important;
          }

          .treatment-more-button .treatment-more-label {
            display: inline-block !important;
            color: #ffffff !important;
            -webkit-text-fill-color: #ffffff !important;
            opacity: 1 !important;
            visibility: visible !important;
            white-space: normal !important;
            text-align: center !important;
            font-size: 11px !important;
            line-height: 1.25 !important;
          }
        }

        .premium-condition-card {
          position: relative;
          min-height: 168px;
          padding: 22px;
          overflow: hidden;
          border: 1px solid rgba(215,181,109,.22);
          border-radius: 20px;
          background:
            radial-gradient(circle at 100% 0%, rgba(215,181,109,.12), transparent 34%),
            linear-gradient(145deg, #0D8182 0%, #075E61 100%);
          box-shadow: 0 18px 44px rgba(3,56,61,.22);
          transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
        }

        .premium-condition-card:hover,
        .premium-condition-card.is-hovered {
          transform: translateY(-5px);
          border-color: rgba(215,181,109,.68);
          box-shadow: 0 26px 60px rgba(3,56,61,.3);
        }

        .premium-condition-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 22px;
        }

        .premium-condition-number {
          color: #D7B56D;
          font-family: ${C.fD};
          font-size: 21px;
          line-height: 1;
        }

        .premium-condition-icon {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(215,181,109,.28);
          border-radius: 11px;
          background: rgba(255,255,255,.07);
        }

        .premium-condition-copy strong {
          display: block;
          margin-bottom: 8px;
          color: #fff;
          font-size: 15px;
          line-height: 1.3;
          font-weight: 800;
        }

        .premium-condition-copy span {
          display: block;
          color: rgba(255,255,255,.7);
          font-size: 12.5px;
          line-height: 1.6;
        }

        .premium-condition-line {
          position: absolute;
          right: 22px;
          bottom: 16px;
          left: 22px;
          height: 1px;
          background: linear-gradient(90deg, #D7B56D, transparent);
          opacity: .62;
        }


        .faq-intro-card h2 {
          margin: 0;
          color: #fff;
          font-family: ${C.fD};
          font-size: clamp(30px,3.5vw,50px);
          font-weight: 400;
          line-height: 1.06;
          letter-spacing: -.03em;
        }

        .faq-intro-card h2 em {
          display: block;
          color: #D7B56D;
          font-style: italic;
        }

        .faq-intro-card > p {
          max-width: 430px;
          margin: 15px 0 22px;
          color: rgba(255,255,255,.76);
          font-size: 14px;
          line-height: 1.7;
        }

        .faq-emergency-note {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          padding: 16px 17px;
          border: 1px solid rgba(215,181,109,.25);
          border-radius: 15px;
          background: rgba(255,255,255,.08);
        }

        .faq-emergency-note > span {
          width: 8px;
          height: 8px;
          flex: 0 0 8px;
          margin-top: 6px;
          border-radius: 50%;
          background: #D7B56D;
        }

        .faq-emergency-note p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 12.5px;
          line-height: 1.55;
        }

        .faq-emergency-note strong {
          color: #fff;
        }

        .faq-preview-column {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-visible-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .faq-item {
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.14);
          border-radius: 16px;
          background: rgba(255,255,255,.08);
          box-shadow: 0 10px 26px rgba(0,0,0,.14);
        }

        .faq-item.is-open {
          border-color: rgba(215,181,109,.5);
          background: rgba(255,255,255,.11);
        }

        .faq-item button {
          width: 100%;
          min-height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 14px 17px;
          border: 0;
          background: transparent;
          color: #fff;
          font: 800 13px ${C.fB};
          line-height: 1.4;
          text-align: left;
          cursor: pointer;
        }

        .faq-item button b {
          width: 29px;
          height: 29px;
          flex: 0 0 29px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #D7B56D;
          color: #0D8182;
          font-size: 18px;
          font-weight: 400;
        }

        .faq-item > p {
          margin: 0;
          padding: 0 56px 17px 17px;
          color: rgba(255,255,255,.74);
          font-size: 12.5px;
          line-height: 1.65;
        }

        .faq-more-button {
          width: 100%;
          min-height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1px solid rgba(215,181,109,.38);
          border-radius: 999px;
          background: rgba(255,255,255,.08);
          color: #fff;
          font: 900 11px ${C.fB};
          cursor: pointer;
        }

        .faq-more-button b {
          width: 24px;
          height: 24px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #D7B56D;
          color: #0D8182;
          font-size: 16px;
          font-weight: 400;
        }

        @media (max-width: 640px) {
          .faq-section {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          .faq-grid {
            grid-template-columns: 1fr !important;
            gap: 22px !important;
          }

          .faq-intro-card h2 {
            font-size: 31px !important;
          }

          .faq-intro-card h2 em {
            display: inline !important;
          }

          .faq-intro-card > p {
            margin: 10px 0 15px !important;
            font-size: 12.5px !important;
            line-height: 1.5 !important;
          }

          .faq-emergency-note {
            padding: 13px 14px !important;
          }

          .faq-item button {
            min-height: 56px !important;
            padding: 12px 14px !important;
            font-size: 12px !important;
          }

          .faq-item > p {
            padding: 0 48px 14px 14px !important;
            font-size: 12px !important;
            line-height: 1.55 !important;
          }

          .faq-more-button {
            min-height: 44px !important;
          }
        }

        .faq-more-column {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-more-toggle {
          width: 100%;
          min-height: 82px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 16px 20px;
          border: 1px solid rgba(215,181,109,.32);
          border-radius: 20px;
          background: rgba(255,255,255,.1);
          color: #fff;
          text-align: left;
          cursor: pointer;
          box-shadow: 0 14px 36px rgba(0,0,0,.18);
        }

        .faq-more-toggle small {
          display: block;
          margin-bottom: 5px;
          color: #D7B56D;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .faq-more-toggle strong {
          color: #fff;
          font-family: ${C.fD};
          font-size: 22px;
          font-weight: 400;
        }

        .faq-more-toggle > b {
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #D7B56D;
          color: #0D8182;
          font-size: 22px;
          font-weight: 400;
        }

        .faq-collapsible-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          animation: faqReveal .3s ease both;
        }

        @keyframes faqReveal {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .auto-scroll-row {
          scroll-behavior: smooth;
        }

        .conditions-section,
        .services-section,
        .faq-section {
          padding-top: 54px !important;
          padding-bottom: 54px !important;
        }

        .conditions-grid,
        .services-grid {
          display: grid !important;
          grid-template-columns: none !important;
          grid-auto-flow: column;
          grid-auto-columns: minmax(280px, 31%);
          gap: 14px !important;
          overflow-x: auto;
          overflow-y: hidden;
          padding-bottom: 8px;
          scroll-snap-type: x mandatory;
          overscroll-behavior-inline: contain;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }

        .conditions-grid::-webkit-scrollbar,
        .services-grid::-webkit-scrollbar {
          display: none;
        }

        .conditions-grid > *,
        .services-grid > * {
          scroll-snap-align: start;
        }

        .more-cardiology-sections {
          padding: 54px 20px;
          background: #F7FBFA;
        }

        .more-cardiology-list {
          overflow: hidden;
          border: 1px solid rgba(13,129,130,.18);
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 18px 44px rgba(13,129,130,.10);
        }

        .more-cardiology-item + .more-cardiology-item {
          border-top: 1px solid rgba(13,129,130,.15);
        }

        .more-cardiology-item > button {
          width: 100%;
          min-height: 62px;
          padding: 14px 20px;
          border: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          background: #ffffff;
          color: #0D8182;
          cursor: pointer;
          font-family: ${C.fB};
          font-size: 14px;
          font-weight: 900;
          text-align: left;
        }

        .more-cardiology-item.is-open > button {
          background: #0D8182;
          color: #ffffff;
        }

        .more-cardiology-item > button b {
          width: 30px;
          height: 30px;
          flex: 0 0 30px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #E8F5F3;
          color: #0D8182;
          font-size: 20px;
          font-weight: 400;
        }

        .more-cardiology-content {
          overflow: hidden;
          background: #ffffff;
        }

        .more-cardiology-content > section {
          padding-top: 42px !important;
          padding-bottom: 42px !important;
        }

        @media (max-width: 760px) {
          .associated-doctors-section,
          .more-cardiology-sections {
            padding: 38px 12px;
          }

          .associated-doctors-heading,
          .more-cardiology-heading {
            margin-bottom: 18px;
          }

          .associated-doctors-grid {
            grid-template-columns: none;
            grid-auto-flow: column;
            grid-auto-columns: 90%;
            gap: 12px;
            overflow-x: auto;
            overflow-y: hidden;
            padding-bottom: 8px;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
          }

          .associated-doctors-grid::-webkit-scrollbar {
            display: none;
          }

          .associated-doctor-card {
            grid-template-columns: minmax(112px, 38%) minmax(0, 62%);
            min-height: 230px;
            scroll-snap-align: start;
            border-radius: 16px;
          }

          .associated-doctor-image {
            min-height: 230px;
          }

          .associated-doctor-content {
            padding: 15px 13px;
          }

          .associated-doctor-content h3 {
            font-size: 19px;
          }

          .associated-doctor-meta small {
            -webkit-line-clamp: 1;
          }

          .premium-condition-card {
            min-height: 146px !important;
            padding: 18px !important;
            border-radius: 17px !important;
          }

          .premium-condition-top {
            margin-bottom: 17px !important;
          }

          .premium-condition-copy strong {
            font-size: 14px !important;
          }

          .premium-condition-copy span {
            font-size: 11.5px !important;
            line-height: 1.5 !important;
          }

          .faq-more-toggle {
            min-height: 66px !important;
            padding: 13px 15px !important;
            border-radius: 15px !important;
          }

          .faq-more-toggle strong {
            font-size: 18px !important;
          }

          .faq-more-toggle > b {
            width: 31px !important;
            height: 31px !important;
            flex-basis: 31px !important;
          }

          .associated-doctor-actions {
            display: grid;
            grid-template-columns: 1fr;
            gap: 7px;
            width: 100%;
          }

          .associated-profile-btn,
          .associated-appointment-btn {
            width: 100%;
            min-height: 38px;
            padding: 7px 9px;
            font-size: 9.5px;
            line-height: 1.2;
            text-align: center;
          }

          /* Hide the oversized diagnostic/clinical image on mobile. */
          .equal-image-card {
            display: none !important;
          }

          .diagnostics-grid {
            grid-template-columns: 1fr !important;
          }

          .conditions-section,
          .services-section,
          .faq-section {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          .conditions-grid,
          .services-grid {
            grid-auto-columns: 86%;
          }

          .more-cardiology-heading h2 {
            font-size: 30px;
          }

          .more-cardiology-item > button {
            min-height: 56px;
            padding: 12px 15px;
            font-size: 12.5px;
          }

          .more-cardiology-content > section {
            padding-top: 28px !important;
            padding-bottom: 28px !important;
          }
        }
        /* FINAL EXCELCARE BRAND OVERRIDES */
        .cardiology-page,
        .cardiology-page button,
        .cardiology-page a {
          --excelcare-teal: #0D8182;
        }

        .cardiology-hero-section,
        .section-dark,
        .faq-section,
        .premium-condition-card,
        .treatment-point-accent,
        .treatment-more-button,
        .associated-profile-btn {
          background-color: #0D8182;
        }

        .cardiology-light-section h2,
        .cardiology-light-section h3,
        .cardiology-light-section strong,
        .treatment-point-copy h3,
        .associated-doctor-meta h3 {
          color: #0D8182;
        }

        .crd-btn-fill,
        .associated-profile-btn,
        .treatment-more-button,
        .faq-more-button {
          background: #0D8182;
        }

        .premium-condition-card {
          background:
            radial-gradient(circle at 100% 0%, rgba(215,181,109,.14), transparent 34%),
            linear-gradient(145deg, #0D8182 0%, rgba(13,129,130,.86) 100%);
        }

        /* FINAL TEXT CONTRAST FIXES */
        .premium-condition-card .premium-condition-number,
        .premium-condition-card .premium-condition-copy strong,
        .premium-condition-card .premium-condition-copy span,
        .premium-condition-card .premium-condition-icon,
        .premium-condition-card .premium-condition-icon svg {
          opacity: 1 !important;
          visibility: visible !important;
        }

        .premium-condition-card .premium-condition-number {
          color: #D7B56D !important;
          -webkit-text-fill-color: #D7B56D !important;
        }

        .premium-condition-card .premium-condition-copy strong {
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          text-shadow: 0 1px 2px rgba(0,0,0,.14);
        }

        .premium-condition-card .premium-condition-copy span {
          color: rgba(255,255,255,.84) !important;
          -webkit-text-fill-color: rgba(255,255,255,.84) !important;
        }

        .premium-condition-card .premium-condition-icon {
          background: rgba(255,255,255,.10) !important;
          border-color: rgba(215,181,109,.48) !important;
        }

        .faq-section .faq-intro-card h2,
        .faq-section .faq-intro-card h2 em {
          opacity: 1 !important;
          visibility: visible !important;
        }

        .faq-section .faq-intro-card h2 {
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
        }

        .faq-section .faq-intro-card h2 em {
          color: #D7B56D !important;
          -webkit-text-fill-color: #D7B56D !important;
        }

        .faq-section .faq-intro-card > p,
        .faq-section .faq-emergency-note p {
          color: rgba(255,255,255,.90) !important;
          -webkit-text-fill-color: rgba(255,255,255,.90) !important;
        }

        .faq-section .faq-emergency-note strong {
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
        }

        .faq-section .faq-emergency-note {
          background: rgba(3,56,61,.20) !important;
          border-color: rgba(215,181,109,.42) !important;
        }

        @media (max-width: 640px) {
          .premium-condition-card .premium-condition-copy strong {
            font-size: 14px !important;
            line-height: 1.32 !important;
          }

          .premium-condition-card .premium-condition-copy span {
            font-size: 11.5px !important;
            line-height: 1.5 !important;
          }

          .faq-section .faq-emergency-note p {
            font-size: 12px !important;
            line-height: 1.55 !important;
          }
        }


        /* COMPACT SYMPTOM LINE DESIGN */
        .more-cardiology-heading {
          text-align: center;
          margin-bottom: 22px;
        }

        .more-cardiology-heading h2 {
          max-width: 760px;
          margin: 0 auto;
          color: #0D8182;
          font-family: ${C.fD};
          font-size: clamp(28px, 3.6vw, 46px);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -.025em;
        }

        .more-cardiology-heading h2 em {
          color: #0D8182;
          font-style: italic;
        }

        .symptom-lines-shell {
          position: relative;
          z-index: 2;
          width: min(1080px, calc(100% - 40px));
          margin: 0 auto;
          padding: 32px;
          border: 1px solid rgba(13,129,130,.16);
          border-radius: 28px;
          background: rgba(255,255,255,.94);
          box-shadow: 0 24px 70px rgba(13,129,130,.12);
        }

        .symptom-lines-head {
          max-width: 760px;
          margin-bottom: 24px;
        }

        .symptom-lines-head h2 {
          margin: 0;
          color: #0D8182;
          font-family: ${C.fD};
          font-size: clamp(29px,3.8vw,48px);
          font-weight: 400;
          line-height: 1.06;
          letter-spacing: -.03em;
        }

        .symptom-lines-head h2 em {
          color: #D7B56D;
          font-style: italic;
        }

        .symptom-lines-head > p {
          max-width: 650px;
          margin: 12px 0 0;
          color: #4A6B67;
          font-size: 13.5px;
          line-height: 1.65;
        }

        .symptom-line-list {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 9px;
        }

        .symptom-line-item {
          min-height: 64px;
          display: grid;
          grid-template-columns: 34px 34px minmax(0,1fr) auto;
          align-items: center;
          gap: 10px;
          padding: 10px 13px;
          border: 1px solid rgba(13,129,130,.15);
          border-radius: 13px;
          background: #FFFFFF;
          box-shadow: 0 9px 24px rgba(13,129,130,.07);
          transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
        }

        .symptom-line-item:hover {
          transform: translateY(-2px);
          border-color: rgba(13,129,130,.34);
          box-shadow: 0 14px 30px rgba(13,129,130,.11);
        }

        .symptom-line-item.is-priority {
          border-left: 3px solid #D7B56D;
          background:
            linear-gradient(90deg, rgba(215,181,109,.11), transparent 32%),
            #FFFFFF;
        }

        .symptom-line-number {
          color: #D7B56D;
          font-family: ${C.fD};
          font-size: 16px;
          line-height: 1;
        }

        .symptom-line-icon {
          width: 31px;
          height: 31px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          background: #E8F5F3;
          border: 1px solid rgba(13,129,130,.13);
        }

        .symptom-line-item strong {
          min-width: 0;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
          font-size: 12.5px;
          font-weight: 800;
          line-height: 1.35;
        }

        .symptom-line-item small {
          padding: 5px 8px;
          border-radius: 999px;
          background: #E8F5F3;
          color: #0D8182;
          font-size: 8px;
          font-weight: 900;
          letter-spacing: .55px;
          line-height: 1.2;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .symptom-line-item.is-priority small {
          background: rgba(215,181,109,.20);
          color: #8B6A26;
        }

        .symptom-line-note {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-top: 17px;
          padding: 13px 15px;
          border-radius: 12px;
          background: #0D8182;
        }

        .symptom-line-note > span {
          width: 7px;
          height: 7px;
          flex: 0 0 7px;
          margin-top: 6px;
          border-radius: 50%;
          background: #D7B56D;
        }

        .symptom-line-note p {
          margin: 0;
          color: rgba(255,255,255,.92);
          font-size: 11.5px;
          line-height: 1.55;
        }

        @media (max-width: 640px) {
          .more-cardiology-heading {
            margin-bottom: 16px !important;
          }

          .more-cardiology-heading h2 {
            font-size: 27px !important;
            line-height: 1.08 !important;
          }

          .symptoms-section {
            padding-top: 34px !important;
            padding-bottom: 34px !important;
          }

          .symptom-lines-shell {
            width: calc(100% - 24px) !important;
            padding: 18px 14px !important;
            border-radius: 18px !important;
          }

          .symptom-lines-head {
            margin-bottom: 16px !important;
          }

          .symptom-lines-head h2 {
            font-size: 29px !important;
          }

          .symptom-lines-head > p {
            margin-top: 8px !important;
            font-size: 12px !important;
            line-height: 1.5 !important;
          }

          .symptom-line-list {
            grid-template-columns: 1fr !important;
            gap: 7px !important;
          }

          .symptom-line-item {
            min-height: 56px !important;
            grid-template-columns: 27px 29px minmax(0,1fr) !important;
            gap: 8px !important;
            padding: 9px 10px !important;
            border-radius: 11px !important;
          }

          .symptom-line-number {
            font-size: 14px !important;
          }

          .symptom-line-icon {
            width: 28px !important;
            height: 28px !important;
          }

          .symptom-line-item strong {
            font-size: 11.5px !important;
            line-height: 1.32 !important;
          }

          .symptom-line-item small {
            display: none !important;
          }

          .symptom-line-note {
            margin-top: 12px !important;
            padding: 11px 12px !important;
          }

          .symptom-line-note p {
            font-size: 10.8px !important;
            line-height: 1.5 !important;
          }
        }


        /* =========================================================
           CARDIOLOGY HERO — COMPACT + READABLE MOBILE
        ========================================================= */
        .hero-video-mobile-image {
          display: none;
        }

        @media (max-width: 767px) {
          .cardiology-hero-section {
            min-height: auto !important;
            padding: 0 !important;
          }

          .cardiology-hero-inner {
            width: calc(100% - 28px) !important;
            padding-top: 30px !important;
            padding-bottom: 34px !important;
          }

          .hero-clinical-grid {
            grid-template-columns: 1fr !important;
            gap: 18px !important;
          }

          .cardiology-hero-section .cardiology-eyebrow {
            margin-bottom: 9px !important;
            padding: 0 !important;
            font-size: 8.5px !important;
            letter-spacing: 1.25px !important;
          }

          .cardiology-hero-section h1 {
            font-size: clamp(38px, 10.8vw, 48px) !important;
            line-height: .98 !important;
          }

          .cardiology-hero-section h1 + p {
            margin-top: 16px !important;
            margin-bottom: 20px !important;
            font-size: 15.5px !important;
            line-height: 1.58 !important;
          }

          .cardiology-hero-actions {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
          }

          .cardiology-hero-actions .crd-btn-fill,
          .cardiology-hero-actions .crd-btn-ghost {
            min-height: 46px !important;
            padding: 0 12px !important;
            font-size: 12px !important;
            white-space: nowrap !important;
          }

          .hero-stats {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 8px !important;
            margin-top: 18px !important;
            max-width: 100% !important;
          }

          .hero-stat-chip {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 7px !important;
            min-height: 36px !important;
            width: auto !important;
            padding: 8px 12px !important;
            border-radius: 999px !important;
            background: rgba(255,255,255,0.96) !important;
            box-shadow: 0 8px 20px rgba(1,50,56,0.12) !important;
            backdrop-filter: blur(10px) !important;
          }

          .hero-stat-value {
            display: inline !important;
            font-size: 17px !important;
            line-height: 1 !important;
          }

          .hero-stat-label {
            display: inline !important;
            margin-top: 0 !important;
            font-size: 9px !important;
            line-height: 1.1 !important;
            letter-spacing: .055em !important;
          }

          /* Mobile: hide video, show requested cardiology image */
          .hero-video-desktop {
            display: none !important;
          }

          .hero-video-mobile-image {
            display: block !important;
            width: 100% !important;
            height: 190px !important;
            object-fit: cover !important;
            object-position: center top !important;
            border-radius: 22px !important;
          }

          .hero-video-stage {
            display: block !important;
            margin-top: 4px !important;
          }

          .hero-video-card {
            min-height: 190px !important;
            border-radius: 22px !important;
            overflow: hidden !important;
          }

          .hero-video-overlay,
          .hero-video-shine,
          .hero-video-badge,
          .hero-video-mini {
            display: none !important;
          }

          .floating-appt {
            display: none !important;
          }

          /* Keep the next section heading visually consistent with the hero */
          .cardiology-doctors-heading,
          .cardiology-section-heading {
            font-size: clamp(34px, 9.2vw, 42px) !important;
            line-height: 1.05 !important;
          }
        }

        @media (max-width: 390px) {
          .cardiology-hero-inner {
            width: calc(100% - 22px) !important;
            padding-top: 24px !important;
            padding-bottom: 28px !important;
          }

          .cardiology-hero-section h1 {
            font-size: clamp(36px, 10.5vw, 44px) !important;
          }

          .cardiology-hero-section h1 + p {
            font-size: 15px !important;
          }

          .cardiology-hero-actions {
            grid-template-columns: 1fr 1fr !important;
          }

          .cardiology-hero-actions .crd-btn-fill,
          .cardiology-hero-actions .crd-btn-ghost {
            font-size: 11.5px !important;
            padding: 0 9px !important;
          }

          .hero-stats {
            margin-top: 14px !important;
          }

          .hero-video-mobile-image,
          .hero-video-card {
            height: 170px !important;
            min-height: 170px !important;
          }

          .cardiology-doctors-heading,
          .cardiology-section-heading {
            font-size: 34px !important;
          }
        }


        /* =========================================================
           CARDIOLOGY HERO — MATCH GENERAL MEDICINE HERO
        ========================================================= */
        .cardiology-gm-hero {
          position: relative !important;
          min-height: 650px !important;
          display: flex !important;
          align-items: center !important;
          overflow: hidden !important;
          background: #055B5C !important;
          color: #ffffff !important;
          isolation: isolate;
        }

        .cardiology-gm-hero-video,
        .cardiology-gm-hero-shade {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .cardiology-gm-hero-video {
          z-index: 0;
          object-fit: cover;
          object-position: center;
          pointer-events: none;
        }

        .cardiology-gm-hero-shade {
          z-index: 1;
          background:
            linear-gradient(
              90deg,
              rgba(3, 56, 61, 0.97) 0%,
              rgba(5, 91, 92, 0.86) 45%,
              rgba(5, 91, 92, 0.22) 100%
            );
          pointer-events: none;
        }

        .cardiology-gm-wrap {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        .cardiology-gm-hero-grid {
          position: relative;
          z-index: 2;
          padding: 90px 0 70px;
          display: grid;
          grid-template-columns: 1.2fr .55fr;
          gap: 80px;
          align-items: end;
        }

        .cardiology-gm-hero-copy {
          max-width: 730px;
        }

        .cardiology-gm-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
          color: #F1DCA8;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.8px;
          text-transform: uppercase;
        }

        .cardiology-gm-eyebrow::before {
          content: "";
          width: 28px;
          height: 1px;
          background: currentColor;
        }

        .cardiology-gm-hero h1 {
          margin: 0 !important;
          color: #ffffff !important;
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif !important;
          font-size: clamp(48px, 6.2vw, 82px) !important;
          font-weight: 400 !important;
          line-height: .98 !important;
          letter-spacing: -1.2px !important;
          text-shadow: 0 18px 40px rgba(0,0,0,.24);
        }

        .cardiology-gm-hero h1 em {
          color: #D7B56D !important;
          font-style: italic;
          font-weight: 400;
        }

        .cardiology-gm-hero-copy > p {
          max-width: 620px;
          margin: 24px 0 0 !important;
          color: rgba(255,255,255,.86) !important;
          font-size: 17px !important;
          line-height: 1.75 !important;
        }

        .cardiology-gm-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .cardiology-gm-btn {
          min-height: 52px;
          padding: 0 24px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid transparent;
          border-radius: 4px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .5px;
          transition: .25s ease;
        }

        .cardiology-gm-btn:hover {
          transform: translateY(-2px);
        }

        .cardiology-gm-btn-gold {
          color: #03383D;
          background: #D7B56D;
        }

        .cardiology-gm-btn-gold:hover {
          background: #C5A158;
        }

        .cardiology-gm-btn-glass {
          color: #ffffff;
          border-color: rgba(255,255,255,.32);
          background: rgba(255,255,255,.08);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .cardiology-gm-hero-card {
          padding: 30px;
          border: 1px solid rgba(255,255,255,.22);
          background: rgba(3,56,61,.72);
          box-shadow: 0 24px 70px rgba(0,0,0,.18);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .cardiology-gm-hero-card > span {
          color: #F1DCA8;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .cardiology-gm-hero-card > strong {
          display: block;
          margin: 13px 0 24px;
          color: #ffffff;
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
          font-size: 26px;
          font-weight: 400;
          line-height: 1.2;
        }

        .cardiology-gm-hero-card-list {
          display: grid;
          grid-template-columns: 36px 1fr;
          border-top: 1px solid rgba(255,255,255,.16);
        }

        .cardiology-gm-hero-card-list small,
        .cardiology-gm-hero-card-list p {
          padding: 13px 0;
          margin: 0;
          border-bottom: 1px solid rgba(255,255,255,.16);
        }

        .cardiology-gm-hero-card-list small {
          color: #D7B56D;
        }

        .cardiology-gm-hero-card-list p {
          color: rgba(255,255,255,.76);
          font-size: 13px;
        }

        @media (max-width: 980px) {
          .cardiology-gm-hero-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .cardiology-gm-hero-card {
            max-width: 460px;
          }
        }

        @media (max-width: 640px) {
          .cardiology-gm-wrap {
            width: calc(100% - 24px);
          }

          .cardiology-gm-hero {
            min-height: 470px !important;
          }

          .cardiology-gm-hero-grid {
            display: block;
            padding: 45px 0 30px;
          }

          .cardiology-gm-eyebrow {
            margin-bottom: 9px;
            font-size: 8.5px;
            letter-spacing: 1.25px;
          }

          .cardiology-gm-hero h1 {
            font-size: clamp(38px, 11vw, 48px) !important;
            line-height: 1 !important;
          }

          .cardiology-gm-hero-copy > p {
            margin-top: 14px !important;
            font-size: 13.5px !important;
            line-height: 1.55 !important;
            display: -webkit-box;
            overflow: hidden;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
          }

          .cardiology-gm-hero-card {
            display: none !important;
          }

          .cardiology-gm-actions {
            margin-top: 18px;
            gap: 8px;
            display: grid;
            grid-template-columns: 1fr 1fr;
          }

          .cardiology-gm-btn {
            width: 100%;
            min-height: 44px;
            padding: 0 10px;
            font-size: 10.5px;
            text-align: center;
          }

          .cardiology-gm-hero-video {
            object-position: center;
          }
        }

        @media (max-width: 380px) {
          .cardiology-gm-actions {
            grid-template-columns: 1fr;
          }
        }



        /* =========================================================
           PROFESSIONAL TYPOGRAPHY + SPACING SYSTEM
           Cardiology page — final authority
           ========================================================= */

        .cardiology-page {
          --type-hero: clamp(52px, 5.2vw, 66px);
          --type-section: clamp(34px, 3.1vw, 42px);
          --type-subsection: clamp(25px, 2.2vw, 30px);
          --type-card-title: 20px;
          --type-body: 15.5px;
          --type-small: 13px;
          --type-label: 11px;
          --type-button: 13.5px;

          --space-section: 64px;
          --space-panel: 28px;
          --space-heading-bottom: 28px;
        }

        /* ---------- HERO ---------- */
        .cardiology-page .cardiology-gm-hero-copy h1 {
          font-size: var(--type-hero) !important;
          line-height: 1.02 !important;
          letter-spacing: -0.035em !important;
        }

        .cardiology-page .cardiology-gm-hero-copy > p {
          font-size: 16px !important;
          line-height: 1.68 !important;
          max-width: 600px !important;
        }

        .cardiology-page .cardiology-gm-eyebrow {
          font-size: 11px !important;
          line-height: 1.3 !important;
        }

        .cardiology-page .cardiology-gm-btn {
          font-size: var(--type-button) !important;
          line-height: 1.2 !important;
        }

        .cardiology-page .cardiology-gm-hero-card > strong {
          font-size: 22px !important;
          line-height: 1.35 !important;
        }

        .cardiology-page .cardiology-gm-hero-card-list p {
          font-size: 13.5px !important;
          line-height: 1.45 !important;
        }

        /* ---------- SECTION SPACING ---------- */
        .cardiology-page .overview-section,
        .cardiology-page .conditions-section,
        .cardiology-page .services-section,
        .cardiology-page .symptoms-section,
        .cardiology-page .emergency-section,
        .cardiology-page .diagnostics-section,
        .cardiology-page .doctor-section,
        .cardiology-page .associated-doctors-section,
        .cardiology-page .faq-section,
        .cardiology-page .more-cardiology-sections,
        .cardiology-page .final-cta-section,
        .cardiology-page .cardiology-light-section,
        .cardiology-page .cardiology-dark-section {
          padding-top: var(--space-section) !important;
          padding-bottom: var(--space-section) !important;
        }

        /* ---------- SECTION TITLES ---------- */
        .cardiology-page .cardiology-section-heading,
        .cardiology-page .overview-section h2,
        .cardiology-page .conditions-section h2,
        .cardiology-page .services-section h2,
        .cardiology-page .symptoms-section h2,
        .cardiology-page .emergency-section h2,
        .cardiology-page .diagnostics-section h2,
        .cardiology-page .doctor-section h2,
        .cardiology-page .associated-doctors-section h2,
        .cardiology-page .faq-section h2,
        .cardiology-page .more-cardiology-sections h2,
        .cardiology-page .final-cta-section h2,
        .cardiology-page .diagnostics-title,
        .cardiology-page .cardiology-doctors-heading {
          font-size: var(--type-section) !important;
          line-height: 1.08 !important;
          letter-spacing: -0.025em !important;
          font-weight: 400 !important;
        }

        /* More Cardiology Information should not dominate the page */
        .cardiology-page .more-cardiology-heading h2 {
          font-size: 36px !important;
          line-height: 1.1 !important;
        }

        /* ---------- BODY COPY ---------- */
        .cardiology-page .overview-section p,
        .cardiology-page .conditions-section p,
        .cardiology-page .services-section p,
        .cardiology-page .symptoms-section p,
        .cardiology-page .emergency-section p,
        .cardiology-page .diagnostics-section p,
        .cardiology-page .doctor-section p,
        .cardiology-page .associated-doctors-section p,
        .cardiology-page .faq-section p,
        .cardiology-page .more-cardiology-sections p,
        .cardiology-page .final-cta-section p {
          font-size: var(--type-body) !important;
          line-height: 1.68 !important;
        }

        /* ---------- SECTION LABELS ---------- */
        .cardiology-page .cardiology-eyebrow,
        .cardiology-page .associated-doctor-content > span,
        .cardiology-page .doctor-mobile-content > span,
        .cardiology-page .diagnostic-kicker,
        .cardiology-page .cardiology-section-label {
          font-size: var(--type-label) !important;
          line-height: 1.35 !important;
          letter-spacing: 0.08em !important;
        }

        .cardiology-page .cardiology-eyebrow {
          margin-bottom: 10px !important;
        }

        /* ---------- CARD / ITEM TITLES ---------- */
        .cardiology-page .conditions-section h3,
        .cardiology-page .services-section h3,
        .cardiology-page .symptoms-section h3,
        .cardiology-page .emergency-section h3,
        .cardiology-page .diagnostics-section h3,
        .cardiology-page .doctor-section h3,
        .cardiology-page .faq-section h3,
        .cardiology-page .associated-doctor-content h3 {
          font-size: var(--type-card-title) !important;
          line-height: 1.25 !important;
          letter-spacing: -0.01em !important;
        }

        .cardiology-page .heart-info-card h4,
        .cardiology-page .quick-appointment-content h4 {
          font-size: 18px !important;
          line-height: 1.3 !important;
        }

        /* ---------- ACCORDION / ROW TEXT ---------- */
        .cardiology-page .more-cardiology-item button span,
        .cardiology-page .faq-question,
        .cardiology-page .symptom-line-item,
        .cardiology-page .treatment-point,
        .cardiology-page .diagnostic-option,
        .cardiology-page .risk-option-label {
          font-size: 15px !important;
          line-height: 1.45 !important;
        }

        /* ---------- DOCTOR TYPOGRAPHY ---------- */
        .cardiology-page .associated-doctor-content h3 {
          font-size: 22px !important;
        }

        .cardiology-page .associated-doctor-content p {
          font-size: 14px !important;
          line-height: 1.5 !important;
        }

        .cardiology-page .associated-doctor-meta strong {
          font-size: 13.5px !important;
          line-height: 1.4 !important;
        }

        .cardiology-page .associated-doctor-meta small {
          font-size: 12px !important;
          line-height: 1.45 !important;
        }

        /* ---------- BUTTONS ---------- */
        .cardiology-page .crd-btn-fill,
        .cardiology-page .doctor-view-profile-link,
        .cardiology-page .doctor-mobile-profile-btn,
        .cardiology-page .associated-profile-btn,
        .cardiology-page .associated-appointment-btn,
        .cardiology-page .risk-book-btn {
          font-size: var(--type-button) !important;
          line-height: 1.2 !important;
        }

        /* ---------- RISK CHECKER ---------- */
        .cardiology-page .risk-title-force {
          font-size: 30px !important;
          line-height: 1.1 !important;
        }

        .cardiology-page .risk-intro-force {
          font-size: 15px !important;
          line-height: 1.65 !important;
        }

        .cardiology-page .risk-result-force strong {
          font-size: 24px !important;
          line-height: 1.15 !important;
        }

        .cardiology-page .risk-result-force p {
          font-size: 13.5px !important;
          line-height: 1.6 !important;
        }

        /* ---------- STAT TYPOGRAPHY ---------- */
        .cardiology-page .overview-stats strong {
          font-size: 28px !important;
          line-height: 1 !important;
        }

        .cardiology-page .overview-stats span {
          font-size: 10.5px !important;
          line-height: 1.35 !important;
        }

        /* ---------- PROFESSIONAL COMPACT SPACING ---------- */
        .cardiology-page .inner-contrast-panel {
          padding: var(--space-panel) !important;
          border-radius: 30px !important;
        }

        .cardiology-page .overview-grid {
          gap: 38px !important;
        }

        .cardiology-page .associated-doctors-heading,
        .cardiology-page .more-cardiology-heading {
          margin-bottom: var(--space-heading-bottom) !important;
        }

        .cardiology-page .associated-doctors-section {
          padding-left: 20px !important;
          padding-right: 20px !important;
        }

        .cardiology-page .associated-doctor-content {
          padding: 20px !important;
        }

        .cardiology-page .associated-doctors-grid {
          gap: 18px !important;
        }

        .cardiology-page .more-cardiology-item button,
        .cardiology-page .faq-item,
        .cardiology-page .treatment-point,
        .cardiology-page .symptom-line-item {
          padding-top: 15px !important;
          padding-bottom: 15px !important;
        }

        /* ---------- TABLET ---------- */
        @media (max-width: 1100px) {
          .cardiology-page {
            --type-hero: clamp(46px, 7vw, 58px);
            --type-section: clamp(32px, 4vw, 38px);
            --space-section: 54px;
            --space-panel: 24px;
          }

          .cardiology-page .overview-grid {
            gap: 28px !important;
          }
        }

        /* ---------- MOBILE ---------- */
        @media (max-width: 640px) {
          .cardiology-page {
            --type-hero: 40px;
            --type-section: 29px;
            --type-subsection: 23px;
            --type-card-title: 18px;
            --type-body: 14.5px;
            --type-small: 12.5px;
            --type-label: 10px;
            --type-button: 13px;

            --space-section: 38px;
            --space-panel: 17px;
            --space-heading-bottom: 20px;
          }

          .cardiology-page .cardiology-gm-hero-copy h1 {
            font-size: 40px !important;
            line-height: 1.04 !important;
          }

          .cardiology-page .cardiology-gm-hero-copy > p {
            font-size: 14.5px !important;
            line-height: 1.6 !important;
          }

          .cardiology-page .cardiology-section-heading,
          .cardiology-page .overview-section h2,
          .cardiology-page .conditions-section h2,
          .cardiology-page .services-section h2,
          .cardiology-page .symptoms-section h2,
          .cardiology-page .emergency-section h2,
          .cardiology-page .diagnostics-section h2,
          .cardiology-page .doctor-section h2,
          .cardiology-page .associated-doctors-section h2,
          .cardiology-page .faq-section h2,
          .cardiology-page .more-cardiology-sections h2,
          .cardiology-page .final-cta-section h2,
          .cardiology-page .diagnostics-title,
          .cardiology-page .cardiology-doctors-heading,
          .cardiology-page .more-cardiology-heading h2 {
            font-size: 29px !important;
            line-height: 1.12 !important;
          }

          .cardiology-page .conditions-section h3,
          .cardiology-page .services-section h3,
          .cardiology-page .symptoms-section h3,
          .cardiology-page .emergency-section h3,
          .cardiology-page .diagnostics-section h3,
          .cardiology-page .doctor-section h3,
          .cardiology-page .faq-section h3,
          .cardiology-page .associated-doctor-content h3 {
            font-size: 18px !important;
          }

          .cardiology-page .inner-contrast-panel {
            border-radius: 20px !important;
          }

          .cardiology-page .associated-doctor-content {
            padding: 16px !important;
          }

          .cardiology-page .risk-title-force {
            font-size: 25px !important;
          }

          .cardiology-page .risk-intro-force {
            font-size: 14.5px !important;
            line-height: 1.58 !important;
          }

          .cardiology-page .overview-stats strong {
            font-size: 24px !important;
          }

          .cardiology-page .overview-stats span {
            font-size: 9.5px !important;
          }
        }


        /* =========================================================
           MOBILE READABILITY BOOST — TARGETED
           FAQ + condition cards + Treatments & Services
           ========================================================= */

        @media (max-width: 640px) {
          /* FAQ question cards */
          .cardiology-page .faq-item button {
            min-height: 68px !important;
            padding: 15px 16px !important;
            font-size: 15px !important;
            line-height: 1.42 !important;
            font-weight: 800 !important;
          }

          .cardiology-page .faq-item > p {
            padding: 0 50px 16px 16px !important;
            font-size: 14px !important;
            line-height: 1.6 !important;
          }

          .cardiology-page .faq-item button b {
            width: 31px !important;
            height: 31px !important;
            flex: 0 0 31px !important;
            font-size: 19px !important;
          }

          .cardiology-page .faq-more-button {
            min-height: 48px !important;
            font-size: 13px !important;
          }

          /* Condition cards */
          .cardiology-page .premium-condition-card {
            min-height: 158px !important;
            padding: 20px !important;
          }

          .cardiology-page .premium-condition-top {
            margin-bottom: 18px !important;
          }

          .cardiology-page .premium-condition-number {
            font-size: 22px !important;
          }

          .cardiology-page .premium-condition-copy strong {
            font-size: 17px !important;
            line-height: 1.32 !important;
            margin-bottom: 7px !important;
          }

          .cardiology-page .premium-condition-copy span {
            font-size: 14px !important;
            line-height: 1.55 !important;
          }

          /* Treatments & Services */
          .cardiology-page .treatment-points-header .cardiology-eyebrow {
            font-size: 11.5px !important;
          }

          .cardiology-page .treatment-points-header h2 {
            font-size: 34px !important;
            line-height: 1.08 !important;
          }

          .cardiology-page .treatment-points-header > p {
            font-size: 14.5px !important;
            line-height: 1.6 !important;
          }

          .cardiology-page .treatment-point-copy h3 {
            font-size: 15px !important;
            line-height: 1.35 !important;
          }

          .cardiology-page .treatment-more-button .treatment-more-label {
            font-size: 13px !important;
            line-height: 1.3 !important;
          }
        }

        /* =========================================================
           FINAL TREATMENTS & SERVICES POLISH
           Cleaner professional layout after removing duplicate number
           ========================================================= */
        .cardiology-page .treatment-point-copy {
          display: flex !important;
          align-items: center !important;
          min-width: 0 !important;
        }

        .cardiology-page .treatment-point-copy > div {
          width: 100% !important;
          min-width: 0 !important;
        }

        @media (max-width: 640px) {
          .cardiology-page .treatment-points-list {
            gap: 9px !important;
          }

          .cardiology-page .treatment-point-row {
            grid-template-columns: 40px minmax(0, 1fr) 42px !important;
            min-height: 78px !important;
            border-radius: 13px !important;
            border-color: rgba(13,129,130,.16) !important;
            box-shadow: 0 8px 20px rgba(13,129,130,.07) !important;
          }

          .cardiology-page .treatment-point-icon {
            background: #E8F5F3 !important;
            border-right: 1px solid rgba(13,129,130,.11) !important;
          }

          .cardiology-page .treatment-point-icon svg {
            width: 17px !important;
            height: 17px !important;
          }

          .cardiology-page .treatment-point-copy {
            display: flex !important;
            align-items: center !important;
            padding: 12px 11px !important;
          }

          .cardiology-page .treatment-point-copy h3 {
            margin: 0 !important;
            color: #075F60 !important;
            font-size: 13.5px !important;
            line-height: 1.28 !important;
            font-weight: 800 !important;
            letter-spacing: -0.01em !important;
            overflow-wrap: normal !important;
            word-break: normal !important;
            hyphens: none !important;
          }

          .cardiology-page .treatment-point-copy p {
            display: none !important;
          }

          .cardiology-page .treatment-point-accent {
            background: #0D8182 !important;
            border-left: 0 !important;
          }

          .cardiology-page .treatment-point-accent span {
            color: #F1DCA8 !important;
            -webkit-text-fill-color: #F1DCA8 !important;
            font-size: 15px !important;
            font-weight: 400 !important;
          }

          .cardiology-page .treatment-more-wrap {
            margin-top: 14px !important;
          }

          .cardiology-page .treatment-more-button {
            min-height: 44px !important;
            border-radius: 14px !important;
            box-shadow: 0 9px 20px rgba(13,129,130,.16) !important;
          }
        }

        @media (max-width: 390px) {
          .cardiology-page .treatment-point-row {
            grid-template-columns: 38px minmax(0, 1fr) 40px !important;
          }

          .cardiology-page .treatment-point-copy {
            padding: 11px 10px !important;
          }

          .cardiology-page .treatment-point-copy h3 {
            font-size: 13px !important;
          }
        }

        /* =========================================================
           FINAL SMALL-TEXT ACCESSIBILITY PASS
           Prevents earlier responsive rules from making copy tiny.
           ========================================================= */
        .cardiology-page .cardiology-eyebrow,
        .cardiology-page .hero-video-badge span,
        .cardiology-page .hero-video-mini span,
        .cardiology-page .heart-click-label,
        .cardiology-page .heart-info-card span,
        .cardiology-page .doctor-mobile-label,
        .cardiology-page .doctor-mobile-tags span,
        .cardiology-page .associated-doctor-content > span,
        .cardiology-page .associated-doctor-meta small,
        .cardiology-page .faq-more-toggle small,
        .cardiology-page .symptom-line-item small,
        .cardiology-page .hero-stat-label,
        .cardiology-page .cardiology-gm-eyebrow,
        .cardiology-page .cardiology-gm-hero-card > span,
        .cardiology-page .overview-stats span {
          font-size: 13px !important;
          line-height: 1.45 !important;
        }

        .cardiology-page .hero-video-mini strong,
        .cardiology-page .heart-info-card p,
        .cardiology-page .doctor-mobile-content > p,
        .cardiology-page .associated-doctor-content > p,
        .cardiology-page .treatment-point-copy p,
        .cardiology-page .premium-condition-copy span,
        .cardiology-page .faq-emergency-note p,
        .cardiology-page .faq-item > p,
        .cardiology-page .faq-intro-card > p,
        .cardiology-page .symptom-lines-head > p,
        .cardiology-page .symptom-line-note p,
        .cardiology-page .cardiology-gm-hero-card-list p,
        .cardiology-page .risk-result-force p {
          font-size: 15px !important;
          line-height: 1.65 !important;
        }

        .cardiology-page .heart-chip,
        .cardiology-page .doctor-view-profile-link,
        .cardiology-page .doctor-mobile-profile-btn,
        .cardiology-page .associated-profile-btn,
        .cardiology-page .associated-appointment-btn,
        .cardiology-page .treatment-more-button,
        .cardiology-page .treatment-more-button .treatment-more-label,
        .cardiology-page .more-cardiology-item > button,
        .cardiology-page .cardiology-hero-actions .crd-btn-ghost,
        .cardiology-page .cardiology-gm-btn,
        .cardiology-page .faq-more-button,
        .cardiology-page .faq-item button {
          font-size: 14px !important;
          line-height: 1.45 !important;
        }

        .cardiology-page .associated-doctor-meta strong,
        .cardiology-page .symptom-line-item strong,
        .cardiology-page .treatment-point-copy h3 {
          font-size: 15px !important;
          line-height: 1.4 !important;
        }

        @media (max-width: 640px) {
          .cardiology-page .cardiology-eyebrow,
          .cardiology-page .hero-video-badge span,
          .cardiology-page .hero-video-mini span,
          .cardiology-page .heart-click-label,
          .cardiology-page .heart-info-card span,
          .cardiology-page .doctor-mobile-label,
          .cardiology-page .doctor-mobile-tags span,
          .cardiology-page .associated-doctor-content > span,
          .cardiology-page .associated-doctor-meta small,
          .cardiology-page .faq-more-toggle small,
          .cardiology-page .symptom-line-item small,
          .cardiology-page .hero-stat-label,
          .cardiology-page .cardiology-gm-eyebrow,
          .cardiology-page .cardiology-gm-hero-card > span,
          .cardiology-page .overview-stats span {
            font-size: 12.5px !important;
          }

          .cardiology-page .doctor-mobile-content > p,
          .cardiology-page .associated-doctor-content > p,
          .cardiology-page .premium-condition-copy span,
          .cardiology-page .faq-item > p,
          .cardiology-page .symptom-lines-head > p,
          .cardiology-page .symptom-line-note p,
          .cardiology-page .cardiology-gm-hero-card-list p {
            font-size: 15px !important;
            line-height: 1.65 !important;
          }

          .cardiology-page .treatment-point-copy h3,
          .cardiology-page .symptom-line-item strong,
          .cardiology-page .associated-doctor-meta strong {
            font-size: 15px !important;
          }
        }

        /* =========================================================
           CLEAR READABILITY INCREASE — FINAL OVERRIDE
           Section titles, descriptions and content points.
           Kept after every earlier responsive rule so it is visible.
           ========================================================= */
        .cardiology-page {
          --readable-section-title: clamp(40px, 4.2vw, 56px);
          --readable-description: 18px;
          --readable-point-title: 18px;
          --readable-point-copy: 16.5px;
        }

        .cardiology-page .cardiology-section-heading,
        .cardiology-page .overview-section h2,
        .cardiology-page .conditions-section h2,
        .cardiology-page .services-section h2,
        .cardiology-page .symptoms-section h2,
        .cardiology-page .emergency-section h2,
        .cardiology-page .diagnostics-section h2,
        .cardiology-page .doctor-section h2,
        .cardiology-page .associated-doctors-section h2,
        .cardiology-page .faq-section h2,
        .cardiology-page .more-cardiology-sections h2,
        .cardiology-page .final-cta-section h2,
        .cardiology-page .diagnostics-title,
        .cardiology-page .cardiology-doctors-heading,
        .cardiology-page .more-cardiology-heading h2 {
          font-size: var(--readable-section-title) !important;
          line-height: 1.09 !important;
        }

        .cardiology-page .overview-section p,
        .cardiology-page .conditions-section > div > div > p,
        .cardiology-page .symptom-lines-head > p,
        .cardiology-page .emergency-section p,
        .cardiology-page .treatment-points-header > p,
        .cardiology-page .diagnostics-intro,
        .cardiology-page .faq-intro-card > p,
        .cardiology-page .final-cta-section p {
          font-size: var(--readable-description) !important;
          line-height: 1.72 !important;
        }

        .cardiology-page .premium-condition-copy strong,
        .cardiology-page .symptom-line-item strong,
        .cardiology-page .treatment-point-copy h3,
        .cardiology-page .associated-doctor-meta strong,
        .cardiology-page .more-cardiology-item > button,
        .cardiology-page .faq-item button {
          font-size: var(--readable-point-title) !important;
          line-height: 1.42 !important;
        }

        .cardiology-page .premium-condition-copy span,
        .cardiology-page .symptom-line-note p,
        .cardiology-page .treatment-point-copy p,
        .cardiology-page .faq-item > p,
        .cardiology-page .associated-doctor-content > p,
        .cardiology-page .cardiology-gm-hero-card-list p {
          font-size: var(--readable-point-copy) !important;
          line-height: 1.65 !important;
        }

        @media (max-width: 640px) {
          .cardiology-page {
            --readable-section-title: 34px;
            --readable-description: 17px;
            --readable-point-title: 17px;
            --readable-point-copy: 16px;
          }

          .cardiology-page .risk-title-force {
            font-size: 32px !important;
            line-height: 1.12 !important;
          }

          .cardiology-page .risk-intro-force {
            font-size: 17px !important;
            line-height: 1.65 !important;
          }

          .cardiology-page .treatment-point-copy p {
            display: block !important;
            margin-top: 5px !important;
          }

          .cardiology-page .symptom-line-item small {
            display: inline-flex !important;
            font-size: 13px !important;
          }
        }

        /* Mobile doctor cards: portrait above, information below. */
        @media (max-width: 760px) {
          .cardiology-page .associated-doctor-card {
            display: flex !important;
            flex-direction: column !important;
            grid-template-columns: none !important;
            min-height: 0 !important;
            height: auto !important;
          }

          .cardiology-page .associated-doctor-image {
            width: 100% !important;
            height: clamp(260px, 78vw, 340px) !important;
            min-height: 0 !important;
            flex: 0 0 auto !important;
            background: #E8F5F3 !important;
          }

          .cardiology-page .associated-doctor-image img {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
            object-position: center top !important;
          }

          .cardiology-page .associated-doctor-content {
            width: 100% !important;
            min-height: 0 !important;
            padding: 20px 18px 18px !important;
          }

          .cardiology-page .associated-doctor-meta small {
            display: block !important;
            overflow: visible !important;
            -webkit-line-clamp: unset !important;
          }

          .cardiology-page .associated-doctor-actions {
            margin-top: 18px !important;
            padding-top: 0 !important;
          }
        }

        /* =========================================================
           COMPLETE SMALL-TEXT READABILITY PASS
           Covers remaining nested and inline-sized content.
           ========================================================= */
        .cardiology-page .cardiology-eyebrow,
        .cardiology-page .hero-video-badge span,
        .cardiology-page .hero-video-mini span,
        .cardiology-page .heart-click-label,
        .cardiology-page .heart-info-card span,
        .cardiology-page .doctor-mobile-label,
        .cardiology-page .doctor-mobile-tags span,
        .cardiology-page .associated-doctor-content > span,
        .cardiology-page .associated-doctor-meta small,
        .cardiology-page .faq-more-toggle small,
        .cardiology-page .symptom-line-item small,
        .cardiology-page .hero-stat-label,
        .cardiology-page .cardiology-gm-eyebrow,
        .cardiology-page .cardiology-gm-hero-card > span,
        .cardiology-page .overview-stats span,
        .cardiology-page .doctor-detail-grid span {
          font-size: 14px !important;
          line-height: 1.5 !important;
        }

        .cardiology-page .hero-video-mini strong,
        .cardiology-page .heart-info-card h4,
        .cardiology-page .doctor-mobile-content > p,
        .cardiology-page .doctor-detail-grid p,
        .cardiology-page .diagnostic-option span,
        .cardiology-page .risk-option-label,
        .cardiology-page .risk-result-force p {
          font-size: 16px !important;
          line-height: 1.62 !important;
        }

        .cardiology-page .heart-info-card p,
        .cardiology-page .diagnostic-option span,
        .cardiology-page .doctor-mini-card > div:last-child > span,
        .cardiology-page .doctor-mobile-tags span,
        .cardiology-page .associated-doctor-meta small {
          font-size: 15px !important;
          line-height: 1.58 !important;
        }

        .cardiology-page .diagnostic-option strong,
        .cardiology-page .doctor-mini-card strong,
        .cardiology-page .doctor-mobile-content h3,
        .cardiology-page .heart-info-card h4 {
          font-size: 18px !important;
          line-height: 1.35 !important;
        }

        .cardiology-page .crd-btn-fill,
        .cardiology-page .crd-btn-ghost,
        .cardiology-page .risk-book-btn,
        .cardiology-page .doctor-view-profile-link,
        .cardiology-page .doctor-mobile-profile-btn,
        .cardiology-page .associated-profile-btn,
        .cardiology-page .associated-appointment-btn {
          font-size: 15px !important;
          line-height: 1.4 !important;
        }

        @media (max-width: 640px) {
          .cardiology-page .cardiology-eyebrow,
          .cardiology-page .hero-video-badge span,
          .cardiology-page .hero-video-mini span,
          .cardiology-page .heart-click-label,
          .cardiology-page .heart-info-card span,
          .cardiology-page .doctor-mobile-label,
          .cardiology-page .doctor-mobile-tags span,
          .cardiology-page .associated-doctor-content > span,
          .cardiology-page .associated-doctor-meta small,
          .cardiology-page .faq-more-toggle small,
          .cardiology-page .symptom-line-item small,
          .cardiology-page .hero-stat-label,
          .cardiology-page .cardiology-gm-eyebrow,
          .cardiology-page .cardiology-gm-hero-card > span,
          .cardiology-page .overview-stats span {
            font-size: 14px !important;
          }

          .cardiology-page .heart-info-card p,
          .cardiology-page .doctor-mobile-content > p,
          .cardiology-page .diagnostic-option span,
          .cardiology-page .risk-option-label,
          .cardiology-page .risk-result-force p,
          .cardiology-page .associated-doctor-meta small {
            display: block !important;
            overflow: visible !important;
            font-size: 16px !important;
            line-height: 1.62 !important;
            -webkit-box-orient: initial !important;
            -webkit-line-clamp: unset !important;
          }

          .cardiology-page .diagnostic-option strong,
          .cardiology-page .doctor-mobile-content h3,
          .cardiology-page .heart-info-card h4 {
            font-size: 18px !important;
          }

          .cardiology-page .crd-btn-fill,
          .cardiology-page .crd-btn-ghost,
          .cardiology-page .risk-book-btn,
          .cardiology-page .doctor-mobile-profile-btn,
          .cardiology-page .associated-profile-btn,
          .cardiology-page .associated-appointment-btn {
            font-size: 15px !important;
          }
        }

        /* Screenshot-requested text increase. */
        .cardiology-page .conditions-intro-copy,
        .cardiology-page .cardiology-gm-hero-copy > p {
          font-size: 18px !important;
          line-height: 1.72 !important;
        }

        .cardiology-page .premium-condition-copy strong {
          font-size: 19px !important;
          line-height: 1.35 !important;
        }

        .cardiology-page .premium-condition-copy span {
          font-size: 16.5px !important;
          line-height: 1.62 !important;
        }

        .cardiology-page .cardiology-gm-btn {
          font-size: 16px !important;
          line-height: 1.35 !important;
        }

        .cardiology-page .associated-doctors-heading .cardiology-eyebrow {
          font-size: 14px !important;
          line-height: 1.45 !important;
        }

        @media (max-width: 640px) {
          .cardiology-page .conditions-intro-copy,
          .cardiology-page .cardiology-gm-hero-copy > p {
            display: block !important;
            overflow: visible !important;
            font-size: 17px !important;
            line-height: 1.65 !important;
            -webkit-box-orient: initial !important;
            -webkit-line-clamp: unset !important;
          }

          .cardiology-page .premium-condition-copy strong {
            font-size: 18px !important;
          }

          .cardiology-page .premium-condition-copy span {
            font-size: 16px !important;
          }

          .cardiology-page .cardiology-gm-btn {
            min-height: 48px !important;
            font-size: 15px !important;
          }

          .cardiology-page .associated-doctors-heading .cardiology-eyebrow {
            font-size: 14px !important;
          }
        }


        /* =========================================================
           FINAL OVERRIDE — COMPACT PROFESSIONAL SYMPTOM STATUS TAGS
           Keeps the status badge small while symptom titles stay readable.
           ========================================================= */
        .cardiology-page .symptom-line-item {
          min-height: 58px !important;
          display: grid !important;
          grid-template-columns: 26px 30px minmax(0, 1fr) auto !important;
          align-items: center !important;
          column-gap: 9px !important;
          row-gap: 4px !important;
          padding: 9px 12px !important;
          border-radius: 12px !important;
          background: #FFFFFF !important;
          border: 1px solid rgba(13,129,130,.16) !important;
          box-shadow: 0 5px 16px rgba(13,129,130,.05) !important;
        }

        .cardiology-page .symptom-line-item.is-priority {
          border-left: 2px solid #D7B56D !important;
          background:
            linear-gradient(
              90deg,
              rgba(215,181,109,.08) 0%,
              rgba(255,255,255,0) 25%
            ),
            #FFFFFF !important;
        }

        .cardiology-page .symptom-line-number {
          font-size: 13px !important;
          line-height: 1 !important;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
        }

        .cardiology-page .symptom-line-icon {
          width: 28px !important;
          height: 28px !important;
          border-radius: 8px !important;
          background: #F0F8F7 !important;
          border: 1px solid rgba(13,129,130,.14) !important;
        }

        .cardiology-page .symptom-line-item strong {
          min-width: 0 !important;
          margin: 0 !important;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
          font-size: 15px !important;
          line-height: 1.3 !important;
          font-weight: 700 !important;
        }

        .cardiology-page .symptom-line-item small {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          justify-self: end !important;
          width: fit-content !important;
          max-width: max-content !important;
          min-width: 0 !important;
          margin: 0 !important;
          padding: 3px 7px !important;
          border-radius: 999px !important;
          background: rgba(13,129,130,.08) !important;
          border: 1px solid rgba(13,129,130,.12) !important;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
          font-size: 9px !important;
          line-height: 1 !important;
          font-weight: 800 !important;
          letter-spacing: .035em !important;
          text-transform: uppercase !important;
          white-space: nowrap !important;
        }

        .cardiology-page .symptom-line-item.is-priority small {
          background: rgba(215,181,109,.13) !important;
          border-color: rgba(215,181,109,.30) !important;
          color: #927022 !important;
          -webkit-text-fill-color: #927022 !important;
        }

        .cardiology-page .symptom-line-item:hover {
          transform: translateY(-1px) !important;
          border-color: rgba(13,129,130,.28) !important;
          box-shadow: 0 8px 22px rgba(13,129,130,.08) !important;
        }

        @media (max-width: 640px) {
          .cardiology-page .symptom-line-list {
            grid-template-columns: 1fr !important;
            gap: 7px !important;
          }

          .cardiology-page .symptom-line-item {
            min-height: 54px !important;
            grid-template-columns: 22px 28px minmax(0, 1fr) auto !important;
            column-gap: 7px !important;
            row-gap: 3px !important;
            padding: 8px 9px !important;
            border-radius: 11px !important;
          }

          .cardiology-page .symptom-line-number {
            font-size: 12px !important;
          }

          .cardiology-page .symptom-line-icon {
            width: 27px !important;
            height: 27px !important;
          }

          .cardiology-page .symptom-line-item strong {
            font-size: 15px !important;
            line-height: 1.28 !important;
          }

          /* Overrides the older mobile 13px readability rule for this badge only. */
          .cardiology-page .symptom-line-item small {
            display: inline-flex !important;
            padding: 3px 6px !important;
            font-size: 8px !important;
            line-height: 1 !important;
            letter-spacing: .025em !important;
            white-space: nowrap !important;
          }
        }


        /* =========================================================
           FINAL OVERRIDE — MOBILE OVERVIEW STATS
           Keep all 3 statistics compact in one row instead of
           stacking them into large full-width cards.
           ========================================================= */
        @media (max-width: 760px) {
          .cardiology-page .overview-content-column .overview-stats {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
            gap: 7px !important;
            margin-top: 12px !important;
            width: 100% !important;
          }

          .cardiology-page .overview-content-column .overview-stats > div {
            min-width: 0 !important;
            min-height: 82px !important;
            padding: 11px 5px !important;
            border-radius: 13px !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            box-shadow: 0 7px 18px rgba(13,129,130,.06) !important;
          }

          .cardiology-page .overview-content-column .overview-stats strong {
            font-size: 23px !important;
            line-height: 1 !important;
            margin: 0 !important;
          }

          .cardiology-page .overview-content-column .overview-stats span {
            margin-top: 6px !important;
            font-size: 8.5px !important;
            line-height: 1.22 !important;
            letter-spacing: .035em !important;
            text-align: center !important;
            white-space: normal !important;
          }
        }

        @media (max-width: 390px) {
          .cardiology-page .overview-content-column .overview-stats {
            gap: 5px !important;
          }

          .cardiology-page .overview-content-column .overview-stats > div {
            min-height: 76px !important;
            padding: 9px 4px !important;
            border-radius: 11px !important;
          }

          .cardiology-page .overview-content-column .overview-stats strong {
            font-size: 21px !important;
          }

          .cardiology-page .overview-content-column .overview-stats span {
            font-size: 7.8px !important;
            line-height: 1.2 !important;
          }
        }

      `}</style>
    </>
  );
}
