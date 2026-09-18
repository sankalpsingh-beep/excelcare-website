import { useState, useEffect, useRef } from "react";
import ContactFooter from "../../components/home/ContactFooter";

// ─── LOCAL IMAGE IMPORTS ─────────────────────────────────────────────────────
// Place all images inside: src/assets/images/Specialities/eecp/
// Required files (rename your actual assets to match these names):
import heroBgImg from "../../assets/images/Specialities/eecp/eecp-hero-bg.jpg";
import heroCardImg from "../../assets/images/Specialities/eecp/eecp-hero-card.jpg";
import whatImg from "../../assets/images/Specialities/eecp/eecp-what.webp";
import mech1Img         from "../../assets/images/Specialities/eecp/eecp-mech-1.jpg";
import mech2Img         from "../../assets/images/Specialities/eecp/eecp-mech-2.jpg";
import mech3Img         from "../../assets/images/Specialities/eecp/eecp-mech-3.jpg";
import safetyImg        from "../../assets/images/Specialities/eecp/eecp-safety.jpg";
import journeyImg       from "../../assets/images/Specialities/eecp/eecp-journey.jpg";
import drSureshImg from "../../assets/images/About/DrSuresh Krishnamurthy Cardiology.png";
import ctaImg           from "../../assets/images/Specialities/eecp/eecp-cta.jpg";

// ─── PALETTE (mirrors Excelcare teal system exactly) ─────────────────────────
const C = {
  teal:       "#0D8182",
  tealDark:   "#178F90",
  tealDeep:   "#0D8182",
  tealMid:    "#36A6A7",
  tealGlow:   "#A8D7D4",
  tealSoft:   "rgba(13,129,130,0.14)",
  tealFaint:  "rgba(13,129,130,0.08)",
  blueWash:   "#E8F5F3",
  gold:       "#D7B56D",
  goldLight:  "#F1DCA8",
  goldFaint:  "rgba(215,181,109,0.12)",
  white:      "#FFFFFF",
  ink:        "#03383D",
  bodyDark:   "#075F63",
  bodyMid:    "#4A6B67",
  offWhite:   "#F7FBFA",
  border:     "rgba(13,129,130,0.18)",
  borderDark: "rgba(255,255,255,0.22)",
  shadow:     "0 28px 86px rgba(13,129,130,0.16)",
  fD:         '"DM Serif Display","Playfair Display",Georgia,serif',
  fB:         '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};

// ─── CONTENT ─────────────────────────────────────────────────────────────────
const compareRows = [
  { feature: "Surgical incisions",  eecp: "No surgery, no incisions",                      surgery: "Major open-heart surgery required" },
  { feature: "Anesthesia",          eecp: "No anesthesia",                                  surgery: "General anesthesia required" },
  { feature: "Hospital stay",       eecp: "No hospital stay",                               surgery: "5–10 day hospital admission" },
  { feature: "Recovery time",       eecp: "35 one-hour outpatient sessions",                surgery: "Weeks of post-surgical recovery" },
  { feature: "Daily activity",      eecp: "Walk in and walk out same day",                  surgery: "Restricted activity for months" },
  { feature: "Side effects",        eecp: "Minimal side effects",                           surgery: "Risk of infection, bleeding, stroke" },
  { feature: "Vessel growth",       eecp: "Stimulates new vessel growth (angiogenesis)",    surgery: "Mechanical fix only — no new growth" },
  { feature: "Duration of results", eecp: "Results last 3–7 years",                        surgery: "Re-blockage possible within years" },
];

const mechanisms = [
  {
    num: "01",
    label: "Diastolic Augmentation",
    heading: "Delivering More Oxygen to Your Heart",
    body: "Special inflatable cuffs, like BP cuffs, around your calves, thighs, and buttocks gently squeeze during the heart's resting phase (diastole), pushing a surge of oxygen-rich blood toward the coronary arteries. Think of it as a gentle, rhythmic pump that your heart didn't have before.",
    img: mech1Img,
  },
  {
    num: "02",
    label: "Systolic Unloading",
    heading: "Reducing Your Heart's Workload",
    body: "A split second before your heart contracts, the cuffs deflate instantly — creating a drop in resistance that makes it significantly easier for your heart to pump. Over time, this reduces the strain on a weakened heart, allowing it to recover and grow stronger session by session.",
    img: mech2Img,
  },
  {
    num: "03",
    label: "Natural Bypass Formation",
    heading: "Your Body Builds New Pathways",
    body: "The increased blood flow stimulates the growth of collateral blood vessels — tiny new channels that route blood around blocked arteries. This process, called angiogenesis, is the cornerstone of why EECP is called 'Natural Bypass Therapy.' Results typically last 3 to 7 years.",
    img: mech3Img,
  },
];

const outcomes = [
  { heading: "Relief from chest pain",           body: "Most patients see a significant reduction in angina episodes, often within the first 3 weeks." },
  { heading: "More energy and stamina",           body: "Improved circulation means you can walk further, climb stairs, and enjoy daily activities again." },
  { heading: "Better sleep and mood",             body: "Reduced pain and improved oxygen delivery contribute to better rest and reduced anxiety." },
  { heading: "Reduced reliance on medications",   body: "Many patients — under their doctor's supervision — reduce angina and heart medication doses." },
  { heading: "Long-lasting results",              body: "Clinical studies show benefits persist for 3 to 7 years in many patients." },
  { heading: "Improved heart function (EF)",      body: "Patients with low ejection fraction often see measurable improvement on follow-up scans." },
];


const journeySteps = [
  { step: "Consultation",       body: "Every patient is seen personally by Dr. Krishnamurthy before starting. He reviews your ECG, echocardiogram, and clinical history and gives an honest recommendation." },
  { step: "During Each Session", body: "You recline on a padded table. Soft cuffs are placed around your legs, and EKG leads monitor your heart in real time. Most patients read, watch TV, or simply rest." },
  { step: "After Each Session",  body: "There is no recovery time. You change, collect your belongings, and walk out. Family members can accompany you and wait comfortably in our lounge." },
  { step: "Monitoring Progress", body: "Our team tracks your symptoms, vitals, and exercise tolerance throughout the programme. At the end of 35 sessions, a follow-up evaluation documents your improvement." },
];

const safetyOk = [
  "Rare: Mild skin irritation or redness under the cuffs — easily prevented with padding",
  "No reported cases of serious cardiac complications from the therapy itself",
  "Safe for elderly patients and those with multiple medical conditions",
];

const safetyNot = [
  "Active deep vein thrombosis (DVT) or blood clots",
  "Severe aortic valve insufficiency",
  "Uncontrolled hypertension (blood pressure above 180/110)",
  "Pregnancy",
  "Significant aortic aneurysm",
];

const whyItems = [
  { heading: "Expert Cardiology Leadership",    body: "Led by Dr. Suresh Krishnamurthy, MD, FACC (USA) — with decades of experience in interventional and non-invasive cardiology." },
  { heading: "Advanced EECP Technology",        body: "Certified, hospital-grade EECP systems imported from the USA with real-time ECG monitoring for maximum safety and effectiveness." },
  { heading: "Personalised Care Plans",         body: "Every patient receives a customised protocol — taking into account their diagnosis, fitness level, and treatment goals. No one-size-fits-all approach." },
  { heading: "Family-Centred Approach",         body: "We understand that heart disease affects the whole family. Our team communicates clearly with patients and their loved ones throughout the treatment journey." },
  { heading: "Convenient Bangalore Location",   body: "Centrally located and easily accessible by public transport and private vehicle, with ample parking and a comfortable waiting area for family members." },
  { heading: "Proven Track Record",             body: "Hundreds of successful EECP courses completed. Patients referred from across Karnataka and neighbouring states." },
];

const testimonials = [
  { quote: "I was told I needed a third bypass surgery. My family was terrified. After completing EECP at Excelcare, I have been chest-pain-free for over two years. I walk 5 km every morning.", name: "R. Venkatesh, 68", role: "Retired Engineer, Bangalore" },
  { quote: "My father's ejection fraction was 30%. The doctors said surgery was too risky. After 35 sessions of EECP, his EF improved to 42% and he has returned to his daily walks.", name: "Priya S.", role: "Daughter of patient, Mysuru" },
  { quote: "I was skeptical at first, but the science is solid and Dr. Suresh explained everything patiently. No pain, no hospital stay — just steady improvement week by week.", name: "Anand K., 61", role: "Business Owner, Bangalore" },
];

const faqs = [
  { q: "Is EECP a replacement for bypass surgery?",                     a: "For eligible patients — especially those who are high surgical risk or have persistent symptoms despite medication — EECP is an effective alternative that avoids the risks of open-heart surgery. Your cardiologist will advise based on your specific condition and test results." },
  { q: "Will EECP work for me if I have already had a bypass or stent?", a: "Yes. Many of our patients come to us after previous surgeries with recurring symptoms. EECP can still stimulate new vessel growth and improve blood flow even in post-surgical hearts." },
  { q: "Is the treatment painful?",                                      a: "No. The cuffs produce a gentle, rhythmic compression — most patients describe it as a firm leg massage. Many fall asleep during sessions." },
  { q: "How soon will I feel results?",                                  a: "Many patients notice reduced angina and improved energy within the first 10–15 sessions. Full benefits are typically felt after completing all 35 sessions." },
  { q: "How long do the results last?",                                  a: "Clinical studies show sustained benefits for 3 to 7 years in the majority of patients. A second course of EECP can be considered if symptoms return." },
  { q: "Is EECP safe for elderly patients?",                             a: "Yes. EECP is widely used in patients in their 70s and 80s. The absence of surgery, anesthesia, and hospitalization makes it especially suitable for older adults with multiple health conditions." },
  { q: "Can my family member accompany me?",                             a: "Absolutely. We encourage family members to come along — our team will explain the procedure, and you are welcome to ask questions at any time." },
  { q: "Is EECP covered by insurance?",                                  a: "Coverage varies by insurer and policy. Our team can assist you with documentation required for insurance pre-authorization. Please contact us to discuss your specific plan." },
  { q: "Is EECP approved by medical authorities?",                       a: "Yes. EECP is FDA (USA) approved and is recommended by major cardiology guidelines for patients with refractory angina and heart failure." },
{
  q: "How do I know if I am a suitable candidate?",
  a: "Schedule a consultation with Dr. Krishnamurthy. He will review your latest ECG, echocardiogram, and clinical history, then provide a clear and honest recommendation based on your condition."
}];

// ─── UTILS ───────────────────────────────────────────────────────────────────
function useFadeIn(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
  const ty = dir === "up" ? "30px" : "0";
  const tx = dir === "left" ? "-30px" : dir === "right" ? "30px" : "0";
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : `translate(${tx}, ${ty})`,
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

// ─── ECG LINE ─────────────────────────────────────────────────────────────────
function ECGLine({ width = 1200, height = 54, color = C.gold, opacity = 0.75 }) {
  const pathRef = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const [len, setLen] = useState(3000);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 400);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength() || 3000);
  }, []);
  const mid = height / 2;
  const seg = (x) =>
    `L${x},${mid} L${x+18},${mid} L${x+22},${mid-5} L${x+26},${mid+4} L${x+28},${mid} L${x+42},${mid} L${x+46},${mid-26} L${x+49},${mid+13} L${x+52},${mid-7} L${x+54},${mid} L${x+68},${mid} L${x+73},${mid-9} L${x+80},${mid} L${x+108},${mid}`;
  const d = `M0,${mid}${seg(0)}${seg(116)}${seg(232)}${seg(348)}${seg(464)}${seg(580)}${seg(696)}${seg(812)}${seg(928)}${seg(1044)} L${width},${mid}`;
  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" style={{ display: "block" }}>
      <path ref={pathRef} d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity={opacity}
        style={{ strokeDasharray: len, strokeDashoffset: drawn ? 0 : len, transition: "stroke-dashoffset 3.2s cubic-bezier(.16,1,.3,1)" }} />
    </svg>
  );
}

// ─── TAG ─────────────────────────────────────────────────────────────────────
function Tag({ children, light = false }) {
  return (
    <div className="eecp-section-label" style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "7px 16px", borderRadius: 999,
      background: light
        ? `linear-gradient(135deg, ${C.goldLight} 0%, ${C.gold} 100%)`
        : `linear-gradient(135deg, ${C.gold} 0%, ${C.goldLight} 100%)`,
      border: "1px solid rgba(255,255,255,0.38)",
      color: C.tealDeep,
      boxShadow: "0 10px 28px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.48)",
      backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      fontSize: 11, fontWeight: 900, letterSpacing: "0.12em", textTransform: "uppercase",
      marginBottom: 16,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.tealDeep, flexShrink: 0 }} />
      {children}
    </div>
  );
}

// ─── SECTION: HERO ────────────────────────────────────────────────────────────
function Hero() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <section className="eecp-hero-section" style={{
      position: "relative", minHeight: "92svh", display: "flex", alignItems: "center",
      overflow: "hidden", background: C.tealDeep, isolation: "isolate",
    }}>
      {/* Background image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img src={heroBgImg} alt="Patient receiving EECP natural bypass therapy at Excelcare Hospital Bangalore"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 28%", filter: "saturate(0.78) contrast(1.05)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(3,56,61,0.96) 0%, rgba(3,56,61,0.82) 46%, rgba(3,56,61,0.28) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 14% 22%, rgba(6,96,104,0.22), transparent 30%), linear-gradient(180deg, rgba(0,0,0,0.14), rgba(0,0,0,0.32))" }} />
      </div>
      {/* Grid texture */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)", backgroundSize: "50px 50px", maskImage: "linear-gradient(90deg, black, transparent 72%)", pointerEvents: "none" }} />

      <div className="eecp-hero-inner" style={{ position: "relative", zIndex: 3, width: "min(1220px,calc(100% - 40px))", margin: "0 auto", paddingTop: 80, paddingBottom: 90 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="eecp-hero-grid">
          {/* Left */}
          <FadeIn dir="left">
            <h1 style={{ margin: 0, color: C.white, fontFamily: C.fD, fontSize: "clamp(46px,6vw,84px)", lineHeight: 0.97, letterSpacing: "-0.046em", fontWeight: 400, textShadow: "0 18px 42px rgba(0,0,0,0.26)" }}>
              Heal Your Heart.
              <br />
              <em style={{ fontStyle: "italic", color: C.goldLight }}>Skip Surgery.</em>
            </h1>

            <p className="eecp-hero-description" style={{ maxWidth: 560, color: "rgba(255,255,255,0.88)", fontSize: 17, lineHeight: 1.86, marginTop: 24, marginBottom: 34 }}>
              FDA-approved, non-invasive therapy that helps your heart heal itself — naturally and safely. No surgery. No needles. No hospital stay. Trusted by thousands of heart patients across the world.
            </p>

            <div className="eecp-hero-actions" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 46 }}>
              <a href="/book-appointment" className="eecp-btn-primary">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>
                </svg>
                Request an Appointment
              </a>
              <a href="tel:08049058888" className="eecp-btn-secondary">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                (080) 4905 8888
              </a>
            </div>

            {/* Stats */}
            <div className="eecp-hero-stats" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, maxWidth: 500 }}>
              {[["35+", "Years Experience"], ["35", "Sessions / Course"], ["3–7", "Years Results Last"]].map(([v, l]) => (
                <div key={l} style={{ padding: "17px 16px", borderRadius: 20, background: "rgba(255,255,255,0.94)", border: `1px solid ${C.border}`, textAlign: "center", backdropFilter: "blur(16px)", boxShadow: "0 16px 44px rgba(3,56,61,0.16)" }}>
                  <strong style={{ display: "block", fontFamily: C.fD, fontSize: 24, color: C.tealDeep, fontWeight: 400 }}>{v}</strong>
                  <span style={{ display: "block", fontSize: 10, fontWeight: 900, color: C.teal, textTransform: "uppercase", letterSpacing: "0.09em", marginTop: 4 }}>{l}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right card */}
          <FadeIn delay={130} dir="right">
            <div style={{ position: "relative", maxWidth: 510, marginLeft: "auto" }}>
              <div style={{ borderRadius: 42, overflow: "hidden", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)", boxShadow: "0 36px 96px rgba(0,0,0,0.28)", backdropFilter: "blur(18px)" }}>
                <div style={{ height: 400, position: "relative", overflow: "hidden" }}>
                  <img src={heroCardImg} alt="EECP therapy session at Excelcare Hospital" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "saturate(0.84)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 22%, rgba(3,56,61,0.86))" }} />
                  <div style={{ position: "absolute", left: 26, right: 26, bottom: 26 }}>
                    <h3 style={{ margin: 0, color: C.white, fontFamily: C.fD, fontSize: "clamp(26px,3vw,40px)", fontWeight: 400, lineHeight: 1.06 }}>
                      Restore your heart's strength — without surgery, without fear.
                    </h3>
                  </div>
                </div>
              </div>

              {/* Float badge */}
              <div style={{ position: "absolute", left: -28, top: 36, padding: "18px 20px", borderRadius: 22, background: "rgba(255,255,255,0.92)", border: `1px solid ${C.border}`, boxShadow: "0 22px 64px rgba(3,56,61,0.20)", backdropFilter: "blur(14px)", maxWidth: 216 }}>
                <span style={{ display: "block", color: C.teal, fontSize: 10, fontWeight: 900, letterSpacing: "1.1px", textTransform: "uppercase", marginBottom: 8 }}>Cardiac monitoring</span>
                <ECGLine height={34} opacity={0.9} />
                <strong style={{ display: "block", color: C.tealDeep, fontFamily: C.fD, fontSize: 21, fontWeight: 400, lineHeight: 1.12, marginTop: 8 }}>
                  Early action saves life.
                </strong>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: WHAT IS EECP ────────────────────────────────────────────────────
function WhatIsEECP() {
  return (
    <section className="eecp-light-section eecp-what-section" style={{ padding: "96px 0", background: `linear-gradient(135deg, ${C.tealDeep} 0%, ${C.tealDark} 52%, ${C.teal} 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -180, right: -140, width: 460, height: 460, borderRadius: "50%", background: "radial-gradient(circle, rgba(112,183,191,0.26), transparent 68%)", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 0, alignItems: "start", padding: 28, borderRadius: 40, background: "linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(232,244,245,0.95) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 30px 90px rgba(0,0,0,0.22)" }} className="eecp-split-grid eecp-what-content-grid">
          <FadeIn delay={90}>
            <Tag>A Diagnosis Doesn't Have to Mean Surgery</Tag>
            <h2 style={{ margin: "0 0 18px", fontFamily: C.fD, fontSize: "clamp(28px,3.4vw,48px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.034em", fontWeight: 400 }}>
              Your body builds its own
              <em style={{ display: "block", fontStyle: "italic", color: C.teal }}> natural detours.</em>
            </h2>
            <p style={{ color: C.bodyDark, fontSize: 16, lineHeight: 1.86, marginBottom: 14 }}>
              Enhanced External Counterpulsation (EECP) is a non-invasive heart treatment designed for patients with blocked arteries, persistent chest pain, and weak hearts causing fatigue and breathlessness. Comfortable cuffs placed on your legs gently compress and release in sync with your heartbeat, dramatically improving blood flow to the heart — with zero needles, zero anesthesia, and zero hospital stay.
            </p>
            <p style={{ color: C.bodyDark, fontSize: 16, lineHeight: 1.86, marginBottom: 24 }}>
              Over a course of treatment, EECP encourages your body to grow new tiny blood vessels around blocked arteries — creating natural bypass channels. This is why patients and cardiologists alike call it <strong style={{ color: C.tealDeep }}>'Natural Bypass Therapy.'</strong>
            </p>
            <p style={{ color: C.bodyMid, fontSize: 15, fontStyle: "italic", lineHeight: 1.82, padding: "16px 20px", borderRadius: 14, background: C.tealFaint, borderLeft: `3px solid ${C.teal}` }}>
              At Excelcare Hospital, Bangalore, Dr. Suresh Krishnamurthy and his team have guided hundreds of patients back to active, comfortable lives using this therapy.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: HOW IT WORKS ────────────────────────────────────────────────────
function HowItWorks() {
  const [active, setActive] = useState(0);
  const m = mechanisms[active];

  return (
    <section className="eecp-light-section eecp-how-section" style={{ padding: "84px 0", background: "linear-gradient(135deg, #edf8f8 0%, #ffffff 48%, #d8eeef 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 52 }}>
          <Tag>How It Works</Tag>
          <h2 style={{ margin: 0, fontFamily: C.fD, fontSize: "clamp(28px,3.4vw,50px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
            Three mechanisms.
            <em style={{ fontStyle: "italic", color: C.teal }}> One remarkable result.</em>
          </h2>
          <p style={{ margin: "14px auto 0", color: C.bodyDark, fontSize: 15, lineHeight: 1.75, maxWidth: 620 }}>
            EECP works through three simultaneous mechanisms that together restore blood flow and encourage your heart to heal naturally.
          </p>
        </FadeIn>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}>
          {mechanisms.map((mech, i) => (
            <button key={mech.label} onClick={() => setActive(i)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 22px", borderRadius: 16, border: `1px solid ${active === i ? C.teal : C.border}`, background: active === i ? C.teal : C.white, cursor: "pointer", fontFamily: C.fB, fontSize: 13, fontWeight: 900, color: active === i ? C.white : C.bodyDark, boxShadow: active === i ? "0 14px 36px rgba(6,96,104,0.22)" : "0 8px 22px rgba(6,96,104,0.06)", transition: "all 0.24s ease" }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: active === i ? "rgba(255,255,255,0.18)" : C.tealFaint, color: active === i ? C.white : C.teal, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, flexShrink: 0, transition: "background 0.24s" }}>{mech.num}</span>
              {mech.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div key={active} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", padding: 30, borderRadius: 38, background: "linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(232,244,245,0.95) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 28px 88px rgba(0,0,0,0.18)", opacity: 1 }} className="eecp-split-grid">
          <div style={{ borderRadius: "36px 100px 36px 36px", overflow: "hidden", height: 380 }}>
            <img src={m.img} alt={m.label} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.82)" }} />
          </div>
          <div style={{ padding: "8px 0" }}>
            <span style={{ display: "block", fontFamily: C.fD, fontSize: 72, color: C.tealSoft, fontWeight: 400, lineHeight: 1, marginBottom: 0 }}>{m.num}</span>
            <span style={{ display: "block", fontSize: 10, fontWeight: 900, color: C.teal, letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: 10 }}>Mechanism {m.num}</span>
            <h3 style={{ margin: "0 0 14px", fontFamily: C.fD, fontSize: "clamp(22px,2.6vw,36px)", color: C.tealDeep, fontWeight: 400, lineHeight: 1.1 }}>{m.heading}</h3>
            <p style={{ color: C.bodyDark, fontSize: 15, lineHeight: 1.84 }}>{m.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: COMPARISON TABLE ────────────────────────────────────────────────
function ComparisonTable() {
  const [hov, setHov] = useState(null);
  return (
    <section className="eecp-brand-section eecp-comparison-section" style={{ padding: "84px 0", background: `linear-gradient(135deg, ${C.tealDark} 0%, ${C.tealDeep} 58%, ${C.teal} 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(6,96,104,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(6,96,104,0.04) 1px,transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }} className="eecp-comparison-inner">
        <FadeIn style={{ textAlign: "center", marginBottom: 52 }}>
          <Tag light>Side by Side</Tag>
          <h2 style={{ margin: 0, fontFamily: C.fD, fontSize: "clamp(28px,3.4vw,50px)", color: C.white, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
            EECP vs. Bypass Surgery
            <em style={{ display: "block", fontStyle: "italic", color: C.goldLight }}> — At a Glance.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={60}>
          <div className="eecp-comparison-table-wrap" style={{ borderRadius: 32, overflow: "hidden", border: "1px solid rgba(255,255,255,0.14)", boxShadow: "0 30px 90px rgba(0,0,0,0.28)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={{ padding: "20px 24px", textAlign: "left", background: "rgba(255,255,255,0.10)", color: C.white, fontFamily: C.fB, fontSize: 13, fontWeight: 900, letterSpacing: "0.06em", borderBottom: "1px solid rgba(255,255,255,0.14)" }}>Feature</th>
                  <th style={{ padding: "20px 24px", textAlign: "left", background: "rgba(112,183,191,0.20)", color: C.goldLight, fontFamily: C.fB, fontSize: 13, fontWeight: 900, letterSpacing: "0.06em", borderBottom: "1px solid rgba(255,255,255,0.14)" }}>EECP (Natural Bypass)</th>
                  <th style={{ padding: "20px 24px", textAlign: "left", background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.82)", fontFamily: C.fB, fontSize: 13, fontWeight: 900, letterSpacing: "0.06em", borderBottom: "1px solid rgba(255,255,255,0.14)" }}>Bypass Surgery / Angioplasty</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, i) => (
                  <tr key={row.feature}
                    onMouseEnter={() => setHov(i)}
                    onMouseLeave={() => setHov(null)}
                    style={{ background: hov === i ? "rgba(255,255,255,0.06)" : "transparent", transition: "background 0.18s" }}>
                    <td style={{ padding: "16px 24px", color: C.white, fontSize: 14, fontWeight: 800, borderBottom: "1px solid rgba(255,255,255,0.07)", verticalAlign: "middle" }}>{row.feature}</td>
                    <td style={{ padding: "16px 24px", color: C.goldLight, fontSize: 14, fontWeight: 800, borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(112,183,191,0.07)", verticalAlign: "middle" }}>
                      <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#5ecb8b", marginRight: 10, verticalAlign: "middle", flexShrink: 0 }} />
                      {row.eecp}
                    </td>
                    <td style={{ padding: "16px 24px", color: "rgba(255,255,255,0.72)", fontSize: 14, borderBottom: "1px solid rgba(255,255,255,0.07)", verticalAlign: "middle" }}>
                      <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "rgba(255,255,255,0.3)", marginRight: 10, verticalAlign: "middle", flexShrink: 0 }} />
                      {row.surgery}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── SECTION: OUTCOMES ────────────────────────────────────────────────────────
function Outcomes() {
  const [hov, setHov] = useState(null);
  return (
    <section className="eecp-light-section eecp-outcomes-section" style={{ padding: "84px 0", background: "linear-gradient(135deg, #edf8f8 0%, #ffffff 48%, #d8eeef 100%)" }}>
      <div style={{ width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 52 }}>
          <Tag>Patient Outcomes</Tag>
          <h2 style={{ margin: 0, fontFamily: C.fD, fontSize: "clamp(28px,3.4vw,50px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
            What patients experience
            <em style={{ display: "block", fontStyle: "italic", color: C.teal }}> after EECP.</em>
          </h2>
          <p style={{ margin: "14px auto 0", color: C.bodyDark, fontSize: 15, lineHeight: 1.75, maxWidth: 620 }}>
            Results vary by individual, but the majority of our patients report meaningful, lasting improvements in quality of life.
          </p>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="eecp-3col-grid">
          {outcomes.map((item, i) => (
            <FadeIn key={item.heading} delay={i * 30}>
              <div
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
                style={{ padding: "30px 26px", borderRadius: 26, background: hov === i ? C.teal : C.white, border: `1px solid ${hov === i ? C.teal : C.border}`, boxShadow: hov === i ? "0 26px 60px rgba(6,96,104,0.20)" : "0 14px 38px rgba(6,96,104,0.08)", transition: "all 0.25s ease", minHeight: 170 }}>
                <div style={{ width: 38, height: 4, borderRadius: 2, background: hov === i ? C.goldLight : C.teal, marginBottom: 18, transition: "background 0.25s" }} />
                <h3 style={{ margin: "0 0 10px", fontFamily: C.fD, fontSize: 21, color: hov === i ? C.white : C.tealDeep, fontWeight: 400, lineHeight: 1.2, transition: "color 0.25s" }}>{item.heading}</h3>
                <p style={{ margin: 0, color: hov === i ? "rgba(255,255,255,0.86)" : C.bodyDark, fontSize: 14, lineHeight: 1.74, transition: "color 0.25s" }}>{item.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─── SECTION: TREATMENT JOURNEY ───────────────────────────────────────────────
function TreatmentJourney() {
  const [hov, setHov] = useState(null);
  return (
    <section className="eecp-light-section eecp-journey-section" style={{ padding: "84px 0", background: "linear-gradient(135deg, #edf8f8 0%, #ffffff 48%, #d8eeef 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "0.86fr 1.14fr", gap: 56, alignItems: "center", padding: 28, borderRadius: 40, background: "linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(232,244,245,0.95) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 30px 90px rgba(0,0,0,0.16)" }} className="eecp-split-grid">
          <FadeIn dir="left">
            <div style={{ borderRadius: "44px 100px 44px 44px", overflow: "hidden", height: 480, boxShadow: "0 38px 88px rgba(6,96,104,0.12)" }}>
              <img src={journeyImg} alt="Patient treatment journey at Excelcare Hospital EECP programme" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "saturate(0.82)" }} />
            </div>
          </FadeIn>
          <FadeIn delay={80}>
            <Tag>Your Treatment Journey</Tag>
            <h2 style={{ margin: "0 0 10px", fontFamily: C.fD, fontSize: "clamp(26px,3.2vw,44px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
              What to expect across
              <em style={{ display: "block", fontStyle: "italic", color: C.teal }}> 35 sessions.</em>
            </h2>
            <p style={{ color: C.bodyDark, fontSize: 15, lineHeight: 1.82, marginBottom: 28 }}>
              A full course of EECP comprises 35 sessions of 1 hour each, typically spread over 6 weeks (6 sessions per week). The schedule is flexible and can be adapted around your routine.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {journeySteps.map((s, i) => (
                <div key={s.step}
                  onMouseEnter={() => setHov(i)}
                  onMouseLeave={() => setHov(null)}
                  style={{ display: "flex", gap: 16, padding: "18px 20px", borderRadius: 20, background: hov === i ? C.teal : C.white, border: `1px solid ${hov === i ? C.teal : C.border}`, boxShadow: hov === i ? "0 20px 50px rgba(6,96,104,0.20)" : "0 8px 22px rgba(6,96,104,0.08)", transition: "all 0.24s ease" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #0D8182, #066068)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 8px 20px rgba(6,96,104,0.20)" }}>
                    <strong className="eecp-step-number" style={{ fontFamily: C.fB, fontSize: 16, color: "#FFFFFF", WebkitTextFillColor: "#FFFFFF", opacity: 1, fontWeight: 900, lineHeight: 1 }}>{i + 1}</strong>
                  </div>
                  <div>
                    <strong style={{ display: "block", color: hov === i ? C.white : C.tealDeep, fontSize: 14.5, fontWeight: 900, marginBottom: 5, transition: "color 0.24s" }}>{s.step}</strong>
                    <span style={{ color: hov === i ? "rgba(255,255,255,0.84)" : C.bodyDark, fontSize: 13.5, lineHeight: 1.65, transition: "color 0.24s" }}>{s.body}</span>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: SAFETY ──────────────────────────────────────────────────────────
function Safety() {
  return (
    <section className="eecp-light-section eecp-safety-section" style={{ padding: "84px 0", background: `linear-gradient(135deg, ${C.tealDark} 0%, ${C.tealDeep} 58%, ${C.teal} 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(6,96,104,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(6,96,104,0.04) 1px,transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "stretch", padding: 28, borderRadius: 40, background: "linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(232,244,245,0.95) 100%)", border: `1px solid ${C.borderDark}`, boxShadow: "0 30px 90px rgba(0,0,0,0.22)" }} className="eecp-split-grid">
          <FadeIn dir="left">
            <Tag>Safety Profile</Tag>
            <h2 style={{ margin: "0 0 16px", fontFamily: C.fD, fontSize: "clamp(26px,3.2vw,44px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
              Decades of clinical safety.
              <em style={{ display: "block", fontStyle: "italic", color: C.teal }}> Thousands of patients.</em>
            </h2>
            <p style={{ color: C.bodyDark, fontSize: 15, lineHeight: 1.84, marginBottom: 22 }}>
              EECP has an outstanding safety record supported by decades of clinical research and real-world use worldwide. The vast majority of patients complete all 35 sessions without any significant side effects.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {safetyOk.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 18px", borderRadius: 16, background: C.tealFaint, border: `1px solid ${C.border}` }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.teal, flexShrink: 0, marginTop: 8 }} />
                  <p style={{ margin: 0, color: C.bodyDark, fontSize: 14, lineHeight: 1.65 }}>{s}</p>
                </div>
              ))}
            </div>

            <div style={{ padding: "22px 24px", borderRadius: 22, background: `linear-gradient(135deg, ${C.tealDeep}, ${C.tealDark})`, border: "1px solid rgba(255,255,255,0.14)" }}>
              <h4 style={{ color: C.goldLight, fontSize: 11, fontWeight: 900, letterSpacing: "1.1px", textTransform: "uppercase", marginBottom: 12 }}>Who Should Not Receive EECP</h4>
              <p style={{ color: "rgba(255,255,255,0.78)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>EECP is not appropriate for everyone. Your cardiologist will screen for the following before recommending treatment:</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {safetyNot.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: C.tealGlow, fontSize: 13, marginTop: 2, flexShrink: 0 }}>—</span>
                    <span style={{ color: "rgba(255,255,255,0.80)", fontSize: 14, lineHeight: 1.6 }}>{s}</span>
                  </div>
                ))}
              </div>
              <p style={{ margin: "16px 0 0", color: "rgba(255,255,255,0.68)", fontSize: 13, fontStyle: "italic", lineHeight: 1.7 }}>
                A complete cardiological evaluation — including your recent ECG, echo, and stress test — is required before starting treatment.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={90} dir="right">
            <div style={{ borderRadius: "44px 100px 44px 44px", overflow: "hidden", height: "100%", minHeight: 520 }}>
              <img src={safetyImg} alt="Elderly patient comfortably receiving EECP therapy at Excelcare Hospital" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "saturate(0.84)" }} />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: TESTIMONIALS ────────────────────────────────────────────────────
function Testimonials() {
  const [active, setActive] = useState(0);
  return (
    <section className="eecp-light-section eecp-testimonials-section" style={{ padding: "84px 0", background: "linear-gradient(135deg, #edf8f8 0%, #ffffff 48%, #d8eeef 100%)" }}>
      <div style={{ width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 52 }}>
          <Tag>Patient Stories</Tag>
          <h2 style={{ margin: 0, fontFamily: C.fD, fontSize: "clamp(28px,3.4vw,50px)", color: C.tealDeep, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
            What our patients
            <em style={{ fontStyle: "italic", color: C.teal }}> say.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={60}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="eecp-3col-grid">
            {testimonials.map((t, i) => (
              <div key={i}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                style={{ padding: "30px 28px", borderRadius: 28, background: active === i ? C.tealDeep : C.white, border: `1px solid ${active === i ? C.tealDeep : C.border}`, boxShadow: active === i ? "0 28px 70px rgba(3,56,61,0.22)" : "0 14px 38px rgba(6,96,104,0.08)", transition: "all 0.28s ease" }}>
                {/* Opening quote mark — typographic, not an icon */}
                <div style={{ fontFamily: C.fD, fontSize: 56, color: active === i ? C.goldLight : C.tealGlow, lineHeight: 0.8, marginBottom: 18, opacity: 0.9 }}>"</div>
                <p style={{ color: active === i ? "rgba(255,255,255,0.88)" : C.bodyDark, fontSize: 15, lineHeight: 1.82, marginBottom: 24, transition: "color 0.28s" }}>
                  {t.quote}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 18, borderTop: `1px solid ${active === i ? "rgba(255,255,255,0.14)" : C.border}` }}>
                  <div style={{ width: 44, height: 44, borderRadius: 13, background: active === i ? "rgba(255,255,255,0.16)" : C.tealFaint, border: `1px solid ${active === i ? "rgba(255,255,255,0.22)" : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <strong style={{ fontFamily: C.fD, fontSize: 20, color: active === i ? C.goldLight : C.teal, fontWeight: 400 }}>{t.name[0]}</strong>
                  </div>
                  <div>
                    <strong style={{ display: "block", color: active === i ? C.white : C.tealDeep, fontSize: 14, fontWeight: 900, transition: "color 0.28s" }}>{t.name}</strong>
                    <span style={{ color: active === i ? C.goldLight : C.teal, fontSize: 12, fontWeight: 700, transition: "color 0.28s" }}>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── SECTION: WHY EXCELCARE ───────────────────────────────────────────────────
function WhyExcelcare() {
  const [hov, setHov] = useState(null);
  return (
    <section style={{ padding: "84px 0", background: `linear-gradient(135deg, ${C.tealDark} 0%, ${C.tealDeep} 58%, ${C.teal} 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -180, right: -120, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(112,183,191,0.16), transparent 68%)", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <FadeIn style={{ textAlign: "center", marginBottom: 52 }}>
          <Tag light>Why Excelcare</Tag>
          <h2 style={{ margin: 0, fontFamily: C.fD, fontSize: "clamp(28px,3.4vw,50px)", color: C.white, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
            Why choose Excelcare Hospital,
            <em style={{ display: "block", fontStyle: "italic", color: C.goldLight }}> Bangalore?</em>
          </h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="eecp-3col-grid">
          {whyItems.map((item, i) => (
            <FadeIn key={item.heading} delay={i * 28}>
              <div
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
                style={{ padding: "30px 26px", borderRadius: 26, background: hov === i ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.09)", border: `1px solid ${hov === i ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.14)"}`, boxShadow: hov === i ? "0 24px 60px rgba(0,0,0,0.22)" : "none", transition: "all 0.25s ease", transform: hov === i ? "translateY(-5px)" : "none" }}>
                <div style={{ width: 38, height: 3, borderRadius: 2, background: C.gold, marginBottom: 18 }} />
                <h3 style={{ margin: "0 0 10px", fontFamily: C.fD, fontSize: 20, color: C.white, fontWeight: 400, lineHeight: 1.2 }}>{item.heading}</h3>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.78)", fontSize: 14, lineHeight: 1.74 }}>{item.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── EECP SPECIALIST ─────────────────────────────────────────────────────────
function Doctor() {
  return (
    <section className="eecp-profile-link-section">
      <div className="eecp-profile-link-inner">
        <div className="eecp-profile-link-photo">
          <img
            src={drSureshImg}
            alt="Dr Suresh Krishnamurthy, Senior Consultant Cardiologist"
          />
        </div>

        <div className="eecp-profile-link-copy">
          <span>EECP Specialist</span>
          <strong>Dr. Suresh Krishnamurthy</strong>
          <b>Senior Consultant Cardiologist</b>
          <p>MD, FMMC, FRCP (Edinburgh), FACC (USA)</p>
          <small>35+ years of clinical and academic experience</small>
        </div>

        <a
          href="/doctors/dr-suresh-krishnamurthy"
          className="eecp-profile-link-button"
        >
          View Doctor Profile
        </a>
      </div>
    </section>
  );
}

// ─── SECTION: FAQ ─────────────────────────────────────────────────────────────
function FAQ() {
  const [active, setActive] = useState(0);
  return (
    <section style={{ padding: "84px 0", background: `linear-gradient(135deg, ${C.tealDeep} 0%, ${C.tealDark} 100%)` }}>
      <div style={{ width: "min(1220px,calc(100% - 40px))", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "0.68fr 1.32fr", gap: 60, alignItems: "start" }} className="eecp-faq-grid">
          {/* Left sticky */}
          <FadeIn dir="left">
            <div style={{ position: "sticky", top: 110 }}>
              <Tag light>Frequently Asked Questions</Tag>
              <h2 style={{ margin: "0 0 16px", fontFamily: C.fD, fontSize: "clamp(26px,3.2vw,44px)", color: C.white, lineHeight: 1.06, letterSpacing: "-0.03em", fontWeight: 400 }}>
                Common questions about
                <em style={{ display: "block", fontStyle: "italic", color: C.goldLight }}> cardiac care.</em>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 14.5, lineHeight: 1.8, marginBottom: 28 }}>
                Stay informed. Spot early warning signs. Take timely action.
              </p>
              <div style={{ padding: "20px 22px", borderRadius: 20, background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.16)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.gold, animation: "eecpPulse 1.3s ease infinite" }} />
                  <span style={{ color: C.goldLight, fontSize: 10.5, fontWeight: 900, letterSpacing: "1.2px", textTransform: "uppercase" }}>Emergency</span>
                </div>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.80)", fontSize: 13, lineHeight: 1.7 }}>
                  Severe chest pain or breathlessness? Call <strong style={{ color: C.white }}>(080) 4905 8888</strong> immediately.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* FAQ accordion */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {faqs.map((item, i) => (
              <FadeIn key={i} delay={i * 28}>
                <div style={{ borderRadius: 18, background: "rgba(255,255,255,0.10)", border: `1px solid ${active === i ? "rgba(216,238,241,0.34)" : "rgba(255,255,255,0.14)"}`, overflow: "hidden", boxShadow: active === i ? "0 16px 40px rgba(0,0,0,0.22)" : "0 8px 20px rgba(0,0,0,0.14)", transition: "border-color 0.22s, box-shadow 0.22s" }}>
                  <button onClick={() => setActive(active === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, padding: "20px 22px", border: 0, background: "transparent", color: C.white, fontSize: 15, fontWeight: 800, textAlign: "left", cursor: "pointer", lineHeight: 1.4, fontFamily: C.fB }}>
                    <span>{item.q}</span>
                    <span style={{ flexShrink: 0, width: 28, height: 28, borderRadius: "50%", background: active === i ? C.tealGlow : "rgba(255,255,255,0.10)", color: active === i ? C.tealDeep : C.goldLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 300, transition: "background 0.22s, transform 0.3s", transform: active === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                  </button>
                  {active === i && (
                    <div style={{ padding: "0 22px 20px" }}>
                      <p style={{ margin: 0, color: "rgba(255,255,255,0.84)", fontSize: 14.5, lineHeight: 1.84 }}>{item.a}</p>
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION: FINAL CTA ───────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section style={{ padding: "104px 0", position: "relative", overflow: "hidden", background: `linear-gradient(135deg, ${C.tealDeep} 0%, ${C.tealDark} 58%, ${C.teal} 100%)` }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <img src={ctaImg} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", opacity: 0.14, filter: "saturate(0.65)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(3,56,61,0.94), rgba(6,96,104,0.90))" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 52%, rgba(112,183,191,0.18), transparent 60%)", pointerEvents: "none" }} />
      </div>

      <div style={{ position: "relative", zIndex: 2, width: "min(1220px,calc(100% - 40px))", margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <div style={{ width: 56, height: 3, background: C.gold, borderRadius: 2, margin: "0 auto 28px" }} />
          <h2 style={{ margin: "0 0 18px", fontFamily: C.fD, fontSize: "clamp(32px,4.5vw,66px)", color: C.white, lineHeight: 1.04, letterSpacing: "-0.042em", fontWeight: 400 }}>
            Take the First Step
            <em style={{ display: "block", fontStyle: "italic", color: C.goldLight }}> Today.</em>
          </h2>
          <p className="eecp-final-description" style={{ maxWidth: 560, margin: "0 auto 40px", color: "rgba(255,255,255,0.84)", fontSize: 17, lineHeight: 1.82 }}>
            If you or someone you love is living with heart disease, angina, or breathlessness — you don't have to choose between doing nothing and going through major surgery. EECP offers a third path: clinically proven, safe, and life-changing.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", marginBottom: 52 }}>
            <a href="/book-appointment" style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 54, padding: "0 32px", borderRadius: 999, background: C.white, color: C.tealDeep, fontSize: 14, fontWeight: 900, textDecoration: "none", boxShadow: "0 16px 42px rgba(3,56,61,0.28)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 22px 54px rgba(3,56,61,0.36)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 16px 42px rgba(3,56,61,0.28)"; }}>
              Book Heart Consultation
            </a>
            <a href="tel:08049058888" style={{ display: "inline-flex", alignItems: "center", height: 54, padding: "0 28px", borderRadius: 999, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)", color: C.white, fontSize: 14, fontWeight: 900, textDecoration: "none", backdropFilter: "blur(12px)", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}>
              Call (080) 4905 8888
            </a>
          </div>

          {/* Contact box */}
          <div style={{ maxWidth: 560, margin: "0 auto", padding: "30px 32px", borderRadius: 28, background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.18)", textAlign: "left" }} className="eecp-contact-box">
            <h3 style={{ margin: "0 0 18px", fontFamily: C.fD, fontSize: 22, color: C.goldLight, fontWeight: 400 }}>
              Book Your Heart Consultation to see if EECP will work for you
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }} className="eecp-contact-grid">
              {[
                ["Phone",    "(080) 4905 8888",          "tel:08049058888"],
                ["Mobile",   "+91 97315 20700",          "tel:+919731520700"],
                ["Email",    "md.excelcare@gmail.com",   "mailto:md.excelcare@gmail.com"],
                ["Location", "Excelcare Hospital, Bangalore", null],
              ].map(([label, val, href]) => (
                <div key={label} style={{ padding: "12px 14px", borderRadius: 12, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <span style={{ display: "block", color: "rgba(255,255,255,0.60)", fontSize: 10, fontWeight: 900, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 4 }}>{label}</span>
                  {href
                    ? <a href={href} style={{ color: C.goldLight, fontSize: 14, fontWeight: 800, textDecoration: "none" }}>{val}</a>
                    : <span style={{ color: "rgba(255,255,255,0.86)", fontSize: 14, fontWeight: 700 }}>{val}</span>
                  }
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}


// ─── COMPACT SECTION ACCORDION ───────────────────────────────────────────────
function CompactSectionToggle({
  id,
  title,
  subtitle,
  image,
  open,
  onToggle,
  children,
}) {
  const sectionRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      const timer = setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      wasOpenRef.current = open;
      return () => clearTimeout(timer);
    }
    wasOpenRef.current = open;
  }, [open]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`eecp-compact-toggle ${open ? "open" : ""}`}
    >
      <button
        type="button"
        className="eecp-compact-toggle-button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-content`}
      >
        {image ? (
          <span className="eecp-compact-toggle-thumb" aria-hidden="true">
            <img src={image} alt="" />
          </span>
        ) : null}

        <span className="eecp-compact-toggle-copy">
          <strong>{title}</strong>
          {subtitle ? <small>{subtitle}</small> : null}
        </span>

        <span className="eecp-compact-toggle-icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        id={`${id}-content`}
        className="eecp-compact-toggle-content"
        aria-hidden={!open}
      >
        <div className="eecp-compact-toggle-inner">{children}</div>
      </div>
    </section>
  );
}

// ─── ROOT EXPORT ──────────────────────────────────────────────────────────────
export default function EECPPage() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection((current) => (current === section ? null : section));
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prev = window.history?.scrollRestoration;
    if (window.history && "scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    scrollTop();
    const raf = requestAnimationFrame(scrollTop);
    const t = setTimeout(scrollTop, 120);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      if (window.history && "scrollRestoration" in window.history && prev) window.history.scrollRestoration = prev;
    };
  }, []);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&display=swap" rel="stylesheet" />

      <main className="eecp-page" style={{ width: "100%", overflowX: "hidden", background: C.tealDeep, color: C.bodyDark, fontFamily: C.fB, WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale" }}>
        <Hero />

        {/* Doctor stays visible directly after the hero */}
        <Doctor />

        {/* Mobile-only concise treatment summary */}
        <section className="eecp-mobile-summary" aria-label="EECP treatment at a glance">
          <div className="eecp-mobile-summary-inner">
            <span className="eecp-mobile-summary-label">EECP at a glance</span>
            <div className="eecp-mobile-summary-grid">
              {[
                "No Surgery",
                "No Anesthesia",
                "No Hospital Stay",
                "35 One-Hour Sessions",
                "Walk In · Walk Out",
                "Natural Bypass Therapy",
              ].map((item) => (
                <strong key={item}>{item}</strong>
              ))}
            </div>
          </div>
        </section>

        {/* All secondary content stays closed initially to reduce scrolling */}
        <div className="eecp-compact-sections">
          <div className="eecp-compact-sections-inner">
            <CompactSectionToggle
              id="what-is-eecp"
              image={whatImg}
              title="What Is EECP?"
              subtitle="Understand natural bypass therapy and how it supports heart health"
              open={openSection === "what"}
              onToggle={() => toggleSection("what")}
            >
              <WhatIsEECP />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="how-eecp-works"
              image={mech1Img}
              title="How EECP Works"
              subtitle="Three mechanisms that improve blood flow and reduce cardiac workload"
              open={openSection === "how"}
              onToggle={() => toggleSection("how")}
            >
              <HowItWorks />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="eecp-comparison"
              image={heroCardImg}
              title="EECP vs Bypass Surgery"
              subtitle="View a side-by-side comparison of treatment and recovery"
              open={openSection === "comparison"}
              onToggle={() => toggleSection("comparison")}
            >
              <ComparisonTable />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="patient-outcomes"
              image={mech2Img}
              title="Patient Outcomes"
              subtitle="Common improvements patients may experience after EECP"
              open={openSection === "outcomes"}
              onToggle={() => toggleSection("outcomes")}
            >
              <Outcomes />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="treatment-journey"
              image={journeyImg}
              title="Treatment Journey"
              subtitle="What to expect during the complete 35-session programme"
              open={openSection === "journey"}
              onToggle={() => toggleSection("journey")}
            >
              <TreatmentJourney />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="eecp-safety"
              image={safetyImg}
              title="Safety & Suitability"
              subtitle="Safety information and conditions that require medical review"
              open={openSection === "safety"}
              onToggle={() => toggleSection("safety")}
            >
              <Safety />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="patient-stories"
              image={heroCardImg}
              title="Patient Stories"
              subtitle="Read experiences shared by patients and families"
              open={openSection === "stories"}
              onToggle={() => toggleSection("stories")}
            >
              <Testimonials />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="why-excelcare"
              image={drSureshImg}
              title="Why Choose Excelcare?"
              subtitle="Specialist leadership, advanced technology and personalised support"
              open={openSection === "why"}
              onToggle={() => toggleSection("why")}
            >
              <WhyExcelcare />
            </CompactSectionToggle>

            <CompactSectionToggle
              id="eecp-faq"
              image={ctaImg}
              title="Frequently Asked Questions"
              subtitle="Open common questions about treatment, safety and results"
              open={openSection === "faq"}
              onToggle={() => toggleSection("faq")}
            >
              <FAQ />
            </CompactSectionToggle>
          </div>
        </div>

        <FinalCTA />
        <ContactFooter />
      </main>

      <style>{`
        /* =========================================================
           BASE RESET
           ========================================================= */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
        html, body { overflow-x: hidden; }

        @keyframes eecpPulse {
          0%,100% { opacity: .5; transform: scale(.84); }
          50%      { opacity: 1; transform: scale(1.16); }
        }

        .eecp-page {
          --ec-teal: #0D8182;
          --ec-teal-mid: #178F90;
          --ec-teal-bright: #36A6A7;
          --ec-deep: #03383D;
          --ec-body: #4A6B67;
          --ec-light: #E8F5F3;
          --ec-paper: #F7FBFA;
          --ec-gold: #D7B56D;
          --ec-gold-light: #F1DCA8;
          width: 100%;
          min-width: 0;
          overflow-x: clip;
          background: #FFFFFF !important;
          color: #03383D !important;
          font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .eecp-page *,
        .eecp-page *::before,
        .eecp-page *::after {
          box-sizing: border-box;
          min-width: 0;
        }

        .eecp-page img,
        .eecp-page video,
        .eecp-page svg,
        .eecp-page table {
          max-width: 100%;
        }

        /* Any text container anywhere on the page should wrap safely,
           never overflow its box or spill past the viewport edge. */
        .eecp-page p,
        .eecp-page span,
        .eecp-page strong,
        .eecp-page h1,
        .eecp-page h2,
        .eecp-page h3,
        .eecp-page h4,
        .eecp-page a,
        .eecp-page td,
        .eecp-page th {
          overflow-wrap: anywhere;
          word-break: normal;
        }

        /* =========================================================
           HERO
           ========================================================= */
        .eecp-page .eecp-hero-section {
          min-height: clamp(660px, 92svh, 920px) !important;
          background:
            radial-gradient(circle at 84% 16%, rgba(215,181,109,0.18), transparent 28%),
            linear-gradient(135deg, #0D8182 0%, #178F90 58%, #36A6A7 100%) !important;
        }
        .eecp-page .eecp-hero-section > div:first-child > div:nth-child(2) {
          background:
            linear-gradient(100deg, rgba(13,129,130,0.94) 0%, rgba(23,143,144,0.80) 48%, rgba(54,166,167,0.24) 100%) !important;
        }
        .eecp-page .eecp-hero-section > div:first-child > div:nth-child(3) {
          background:
            radial-gradient(circle at 14% 22%, rgba(255,255,255,0.14), transparent 30%),
            linear-gradient(180deg, rgba(3,56,61,0.04), rgba(3,56,61,0.18)) !important;
        }
        .eecp-page .eecp-hero-section h1,
        .eecp-page .eecp-hero-section h3,
        .eecp-page .eecp-hero-section p {
          text-shadow: 0 3px 18px rgba(3,56,61,0.18);
        }
        .eecp-page .eecp-hero-section h1 em {
          color: #F1DCA8 !important;
          -webkit-text-fill-color: #F1DCA8 !important;
        }

        /* =========================================================
           LIGHT / BRAND SECTION THEMING
           ========================================================= */
        .eecp-page .eecp-light-section {
          background:
            radial-gradient(circle at 10% 10%, rgba(13,129,130,0.06), transparent 28%),
            linear-gradient(135deg, #FFFFFF 0%, #F7FBFA 52%, #E8F5F3 100%) !important;
        }
        .eecp-page .eecp-light-section h2,
        .eecp-page .eecp-light-section h3,
        .eecp-page .eecp-light-section h4,
        .eecp-page .eecp-light-section strong {
          color: #03383D !important;
          -webkit-text-fill-color: #03383D !important;
        }
        .eecp-page .eecp-light-section h2 em,
        .eecp-page .eecp-light-section h3 em {
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
        }
        .eecp-page .eecp-light-section p,
        .eecp-page .eecp-light-section span {
          color: #4A6B67;
        }

        .eecp-page .eecp-brand-section {
          background:
            radial-gradient(circle at 86% 14%, rgba(215,181,109,0.15), transparent 26%),
            linear-gradient(135deg, #0D8182 0%, #178F90 58%, #36A6A7 100%) !important;
        }

        .eecp-page .eecp-split-grid {
          background: linear-gradient(135deg, #FFFFFF 0%, #F7FBFA 54%, #E8F5F3 100%) !important;
          border-color: rgba(13,129,130,0.18) !important;
          box-shadow: 0 28px 80px rgba(13,129,130,0.12) !important;
        }

        .eecp-page [style*="linear-gradient(135deg, #f1dca8"],
        .eecp-page [style*="linear-gradient(135deg, #d7b56d"] {
          color: #03383D !important;
          -webkit-text-fill-color: #03383D !important;
        }

        .eecp-page a[href="/book-appointment"] {
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }
        .eecp-page a[href="/book-appointment"]:hover {
          transform: translateY(-2px);
        }

        /* =========================================================
           COMPARISON TABLE — desktop table, mobile equal-width cards
           ========================================================= */
        .eecp-page table { width: 100% !important; }
        .eecp-page th, .eecp-page td { overflow-wrap: anywhere; word-break: normal; }


        /* =========================================================
           RESPONSIVE — large tablets / small desktops
           ========================================================= */
        @media (max-width: 1180px) {
          .eecp-hero-grid, .eecp-split-grid, .eecp-doctor-grid, .eecp-faq-grid {
            grid-template-columns: 1fr !important;
            gap: 38px !important;
          }
          .eecp-hero-grid { padding-top: 92px !important; padding-bottom: 74px !important; }
          .eecp-hero-grid > div:last-child > div { margin-left: 0 !important; margin-right: auto !important; }
          .eecp-3col-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .eecp-footer-top { grid-template-columns: 1fr; gap: 34px; }
          .eecp-footer-columns { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .eecp-footer-bottom { align-items: flex-start; flex-direction: column; }
        }

        /* Tablets */
        @media (max-width: 900px) {
          .eecp-page section { padding-top: 72px !important; padding-bottom: 72px !important; }
          .eecp-page .eecp-hero-section { min-height: auto !important; }
          .eecp-page .eecp-hero-grid { gap: 34px !important; }
          .eecp-page .eecp-hero-grid h1 { font-size: clamp(44px, 9vw, 68px) !important; }
          .eecp-page .eecp-split-grid { padding: 24px !important; border-radius: 30px !important; }
          .eecp-page .eecp-3col-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }

        /* Touch devices */
        @media (hover: none) and (pointer: coarse) {
          .eecp-page a, .eecp-page button { min-height: 44px; }
          .eecp-page [style*="translateY(-6px)"], .eecp-page [style*="translateY(-3px)"] { transform: none !important; }
        }

        /* iOS Safari */
        @supports (-webkit-touch-callout: none) {
          .eecp-page .eecp-hero-section { min-height: -webkit-fill-available; }
          .eecp-page [style*="backdropFilter"] { -webkit-backdrop-filter: blur(14px); }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .eecp-page *, .eecp-page *::before, .eecp-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }

        @supports (padding-bottom: env(safe-area-inset-bottom)) {
          main > section:last-child { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
        }

        /* =========================================================
           COMPACT SECTION BUTTONS
           ========================================================= */
        .eecp-compact-sections {
          padding: 34px 0 44px;
          background:
            linear-gradient(180deg, #f7fbfa 0%, #e8f5f3 100%);
        }

        .eecp-compact-sections-inner {
          width: min(1220px, calc(100% - 40px));
          margin: 0 auto;
          display: grid;
          gap: 12px;
        }

        .eecp-compact-toggle {
          overflow: hidden;
          border: 1px solid rgba(13,129,130,0.18);
          border-radius: 22px;
          background: rgba(255,255,255,0.97);
          box-shadow: 0 14px 38px rgba(3,56,61,0.08);
          transition:
            border-color .25s ease,
            box-shadow .25s ease,
            transform .25s ease;
        }

        .eecp-compact-toggle:hover {
          transform: translateY(-2px);
          border-color: rgba(13,129,130,0.34);
          box-shadow: 0 20px 48px rgba(3,56,61,0.12);
        }

        .eecp-compact-toggle.open {
          border-color: rgba(215,181,109,0.8);
          box-shadow: 0 24px 62px rgba(3,56,61,0.14);
        }

        .eecp-compact-toggle-button {
          width: 100%;
          min-height: 78px;
          padding: 16px 20px;
          border: 0;
          background: transparent;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 18px;
          text-align: left;
          cursor: pointer;
          font-family: ${C.fB};
        }

        .eecp-compact-toggle.open .eecp-compact-toggle-button {
          background:
            linear-gradient(
              135deg,
              rgba(13,129,130,0.09),
              rgba(215,181,109,0.08)
            );
          border-bottom: 1px solid rgba(13,129,130,0.14);
        }

        .eecp-compact-toggle-copy {
          min-width: 0;
          display: grid;
          gap: 4px;
        }

        .eecp-compact-toggle-copy strong {
          color: #0D8182;
          font-family: ${C.fD};
          font-size: clamp(20px, 2vw, 27px);
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -0.02em;
        }

        .eecp-compact-toggle-copy small {
          color: #4A6B67;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.45;
        }

        .eecp-compact-toggle-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          background: #0D8182;
          color: #fff;
          font-size: 24px;
          font-weight: 700;
          line-height: 1;
          box-shadow: 0 10px 24px rgba(13,129,130,0.2);
        }

        .eecp-compact-toggle.open .eecp-compact-toggle-icon {
          background: #D7B56D;
          color: #03383D;
        }

        .eecp-page .eecp-step-number {
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          opacity: 1 !important;
          visibility: visible !important;
          font-weight: 900 !important;
        }

        .eecp-compact-toggle-content {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          visibility: hidden;
          transition:
            grid-template-rows .42s ease,
            opacity .3s ease,
            visibility 0s linear .42s;
        }

        .eecp-compact-toggle.open .eecp-compact-toggle-content {
          grid-template-rows: 1fr;
          opacity: 1;
          visibility: visible;
          transition:
            grid-template-rows .42s ease,
            opacity .35s ease .06s,
            visibility 0s linear 0s;
        }

        .eecp-compact-toggle-inner {
          min-height: 0;
          overflow: hidden;
        }

        /* Remove duplicated outer gaps from sections placed inside accordions */
        .eecp-compact-toggle-inner > section {
          margin: 0 !important;
        }

        /* =========================================================
           GLOBAL COMPACT OVERRIDES
           ========================================================= */
        .eecp-page .eecp-light-section,
        .eecp-page .eecp-brand-section {
          padding-top: 54px !important;
          padding-bottom: 54px !important;
        }

        .eecp-page .eecp-compact-toggle-inner .eecp-light-section,
        .eecp-page .eecp-compact-toggle-inner .eecp-brand-section {
          padding-top: 42px !important;
          padding-bottom: 42px !important;
        }

        .eecp-page h2 {
          line-height: 1.08 !important;
        }

        .eecp-page p {
          line-height: 1.62 !important;
        }

        .eecp-page .eecp-split-grid {
          gap: 28px !important;
          padding: 20px !important;
          border-radius: 28px !important;
        }

        .eecp-page .eecp-3col-grid {
          gap: 12px !important;
        }

        .eecp-page .eecp-comparison-table-wrap {
          border-radius: 22px !important;
        }

        .eecp-page .eecp-comparison-table-wrap th {
          padding: 14px 16px !important;
          font-size: 12px !important;
        }

        .eecp-page .eecp-comparison-table-wrap td {
          padding: 12px 16px !important;
          font-size: 13px !important;
          line-height: 1.45 !important;
        }

        .eecp-page .eecp-compact-toggle-button {
          min-height: 68px;
          padding: 13px 17px;
        }

        .eecp-page .eecp-compact-toggle-copy strong {
          font-size: clamp(18px, 1.6vw, 23px);
        }

        .eecp-page .eecp-compact-toggle-copy small {
          font-size: 11px;
        }

        .eecp-page .eecp-compact-toggle-icon {
          width: 36px;
          height: 36px;
          font-size: 21px;
        }

        .eecp-page .eecp-compact-sections-inner {
          gap: 9px;
        }

        .eecp-page .eecp-compact-sections {
          padding-top: 26px;
          padding-bottom: 34px;
        }

        /* Hero */
        .eecp-page .eecp-hero-section {
          min-height: 78svh !important;
        }

        .eecp-page .eecp-hero-inner {
          padding-top: 62px !important;
          padding-bottom: 58px !important;
        }

        .eecp-page .eecp-hero-grid {
          gap: 38px !important;
        }

        /* Doctor */
        .eecp-page .eecp-doctor-section {
          padding-top: 54px !important;
          padding-bottom: 54px !important;
        }

        /* FAQ */
        .eecp-page .eecp-faq-section {
          padding-top: 48px !important;
          padding-bottom: 48px !important;
        }

        /* CTA */
        .eecp-page .eecp-final-cta {
          padding-top: 48px !important;
          padding-bottom: 48px !important;
        }

        @media (max-width: 900px) {
          .eecp-page .eecp-light-section,
          .eecp-page .eecp-brand-section,
          .eecp-page .eecp-compact-toggle-inner .eecp-light-section,
          .eecp-page .eecp-compact-toggle-inner .eecp-brand-section {
            padding-top: 40px !important;
            padding-bottom: 40px !important;
          }

          .eecp-page .eecp-split-grid {
            gap: 20px !important;
            padding: 16px !important;
            border-radius: 22px !important;
          }

          .eecp-page .eecp-hero-section {
            min-height: auto !important;
          }

          .eecp-page .eecp-hero-inner {
            padding-top: 52px !important;
            padding-bottom: 44px !important;
          }
        }

        /* =========================================================
           TEXT-FIRST ACCORDIONS — HIDE SECTION IMAGES (desktop base;
           mobile-specific overrides live in the mobile block below)
           ========================================================= */
        .eecp-compact-toggle-inner .eecp-what-visual {
          display: none !important;
        }

        .eecp-compact-toggle-inner .eecp-light-section,
        .eecp-compact-toggle-inner .eecp-brand-section {
          padding: 28px 0 !important;
        }

        .eecp-compact-toggle-inner h2 {
          margin-bottom: 12px !important;
        }

        .eecp-compact-toggle-inner p {
          margin-top: 8px !important;
          margin-bottom: 12px !important;
        }

        /* =========================================================
           PREMIUM SECTION NAVIGATION (desktop / tablet)
           ========================================================= */
        .eecp-page .eecp-compact-sections {
          padding: 28px 0 38px !important;
          background:
            radial-gradient(circle at 8% 4%, rgba(13,129,130,.07), transparent 28%),
            linear-gradient(180deg, #F8FCFB 0%, #EDF7F6 100%) !important;
        }

        .eecp-page .eecp-compact-sections-inner {
          width: min(1120px, calc(100% - 36px)) !important;
          display: grid !important;
          grid-template-columns: 1fr !important;
          gap: 10px !important;
        }

        .eecp-page .eecp-compact-toggle {
          position: relative;
          overflow: hidden;
          border-radius: 18px !important;
          border: 1px solid rgba(13,129,130,.16) !important;
          background: rgba(255,255,255,.98) !important;
          box-shadow:
            0 10px 24px rgba(3,56,61,.06),
            inset 0 1px 0 rgba(255,255,255,.95) !important;
          transition:
            transform .22s ease,
            box-shadow .22s ease,
            border-color .22s ease !important;
        }

        .eecp-page .eecp-compact-toggle::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
          background: linear-gradient(180deg, #D7B56D, #0D8182);
          opacity: .75;
        }

        .eecp-page .eecp-compact-toggle:hover {
          transform: translateY(-1px) !important;
          border-color: rgba(13,129,130,.30) !important;
          box-shadow: 0 15px 34px rgba(3,56,61,.09) !important;
        }

        .eecp-page .eecp-compact-toggle.open {
          border-color: rgba(215,181,109,.78) !important;
          box-shadow: 0 18px 42px rgba(3,56,61,.11) !important;
        }

        .eecp-page .eecp-compact-toggle-button {
          min-height: 76px !important;
          height: auto !important;
          padding: 10px 14px 10px 16px !important;
          display: grid !important;
          grid-template-columns: 56px minmax(0,1fr) 36px !important;
          align-items: center !important;
          gap: 13px !important;
          background: transparent !important;
        }

        .eecp-page .eecp-compact-toggle.open .eecp-compact-toggle-button {
          background:
            linear-gradient(
              135deg,
              rgba(13,129,130,.07),
              rgba(215,181,109,.07)
            ) !important;
          border-bottom: 1px solid rgba(13,129,130,.12) !important;
        }

        .eecp-compact-toggle-thumb {
          width: 56px !important;
          height: 56px !important;
          border-radius: 14px !important;
          overflow: hidden !important;
          border: 1px solid rgba(215,181,109,.48) !important;
          background: #EAF5F4 !important;
          box-shadow: 0 7px 16px rgba(3,56,61,.10) !important;
        }

        .eecp-compact-toggle-thumb img {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          object-fit: cover !important;
          object-position: center !important;
        }

        .eecp-page .eecp-compact-toggle-copy {
          display: grid !important;
          gap: 3px !important;
          min-width: 0 !important;
        }

        .eecp-page .eecp-compact-toggle-copy strong {
          color: #067476 !important;
          font-family: ${C.fB} !important;
          font-size: 15px !important;
          font-weight: 900 !important;
          line-height: 1.2 !important;
          letter-spacing: 0 !important;
        }

        .eecp-page .eecp-compact-toggle-copy small {
          display: -webkit-box !important;
          -webkit-box-orient: vertical !important;
          -webkit-line-clamp: 1 !important;
          overflow: hidden !important;
          color: #607877 !important;
          font-size: 10px !important;
          line-height: 1.35 !important;
          font-weight: 700 !important;
        }

        .eecp-page .eecp-compact-toggle-icon {
          width: 34px !important;
          height: 34px !important;
          border-radius: 50% !important;
          display: grid !important;
          place-items: center !important;
          background: linear-gradient(145deg, #169899, #087273) !important;
          color: #FFFFFF !important;
          font-size: 18px !important;
          font-weight: 700 !important;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.30),
            0 7px 16px rgba(13,129,130,.20) !important;
        }

        .eecp-page .eecp-compact-toggle.open .eecp-compact-toggle-icon {
          background: #D7B56D !important;
          color: #03383D !important;
          transform: rotate(180deg);
        }

        .eecp-page .eecp-compact-toggle-content {
          background: #FFFFFF !important;
        }

        .eecp-page .eecp-compact-toggle-inner {
          padding: 0 12px 12px !important;
          background: #FFFFFF !important;
        }

        .eecp-page .eecp-compact-toggle-inner > section {
          border-radius: 16px !important;
          overflow: hidden !important;
        }

        @media (min-width: 901px) {
          .eecp-page .eecp-compact-sections-inner {
            grid-template-columns: repeat(2, minmax(0,1fr)) !important;
          }

          .eecp-page .eecp-compact-toggle.open {
            grid-column: 1 / -1 !important;
          }
        }

        /* Opened sections: tighter content width and spacing (desktop) */
        .eecp-page .eecp-compact-toggle-inner > section > div {
          width: min(1040px, calc(100% - 24px)) !important;
        }

        .eecp-page .eecp-split-grid {
          padding: 16px !important;
          gap: 22px !important;
          border-radius: 22px !important;
        }

        .eecp-page .eecp-compact-toggle-inner img {
          max-height: 290px !important;
          object-fit: cover !important;
        }

        .eecp-page .eecp-compact-toggle-inner
        [style*="height: 480"],
        .eecp-page .eecp-compact-toggle-inner
        [style*="height: 400"],
        .eecp-page .eecp-compact-toggle-inner
        [style*="height: 380"],
        .eecp-page .eecp-compact-toggle-inner
        [style*="minHeight: 520"] {
          height: 290px !important;
          min-height: 290px !important;
          max-height: 290px !important;
          border-radius: 20px !important;
        }

        .eecp-page .eecp-compact-toggle-inner h2 {
          font-size: clamp(25px, 3vw, 38px) !important;
          margin-bottom: 10px !important;
        }

        .eecp-page .eecp-compact-toggle-inner h3 {
          font-size: 18px !important;
        }

        .eecp-page .eecp-compact-toggle-inner p {
          font-size: 13px !important;
          line-height: 1.55 !important;
        }

        .eecp-page .eecp-3col-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          gap: 10px !important;
        }

        .eecp-page .eecp-3col-grid > div > div,
        .eecp-page .eecp-3col-grid > div {
          min-height: 0 !important;
        }

        .eecp-page .eecp-3col-grid [style*="padding: 30px 26px"],
        .eecp-page .eecp-3col-grid [style*="padding: 30px 28px"] {
          padding: 18px !important;
          min-height: 150px !important;
          border-radius: 18px !important;
        }

        /* Final CTA: shorter */
        .eecp-page > section:nth-last-of-type(1) {
          padding-top: 68px !important;
          padding-bottom: 68px !important;
        }

        .eecp-contact-box {
          max-width: 620px !important;
          padding: 22px !important;
        }

        @media (max-width: 900px) {
          .eecp-page .eecp-hero-grid {
            grid-template-columns: 1fr !important;
          }

          .eecp-page .eecp-hero-grid > div:nth-child(2) > div {
            max-width: 520px !important;
            margin: 0 auto !important;
          }

          .eecp-page .eecp-3col-grid {
            grid-template-columns: repeat(2, minmax(0,1fr)) !important;
          }
        }

        /* Shared ContactFooter component */
        .eecp-page > footer {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
        }

        .eecp-page > footer *,
        .eecp-page footer h1,
        .eecp-page footer h2,
        .eecp-page footer h3,
        .eecp-page footer h4,
        .eecp-page footer p,
        .eecp-page footer span,
        .eecp-page footer a {
          word-break: normal !important;
          overflow-wrap: break-word !important;
          hyphens: none !important;
        }

        @media (max-width: 640px) {
          .eecp-page > footer {
            overflow: hidden !important;
          }

          .eecp-page footer h1,
          .eecp-page footer h2,
          .eecp-page footer h3 {
            white-space: normal !important;
          }
        }

        /* FINAL OVERRIDE — keep treatment journey step numbers clearly visible */
        .eecp-page .eecp-light-section .eecp-step-number,
        .eecp-page .eecp-journey-section .eecp-step-number,
        .eecp-page .eecp-step-number {
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          text-fill-color: #FFFFFF !important;
          opacity: 1 !important;
          visibility: visible !important;
          font-weight: 900 !important;
          text-shadow: 0 1px 2px rgba(0,0,0,0.12) !important;
        }

        /* =========================================================
           READABILITY PASS — body copy, labels, buttons (desktop base)
           ========================================================= */
        .eecp-page p {
          font-size: 17px !important;
          line-height: 1.72 !important;
        }

        .eecp-page li,
        .eecp-page span[style*="line-height"],
        .eecp-page .eecp-compact-toggle-copy small {
          font-size: 16px !important;
          line-height: 1.62 !important;
        }

        .eecp-page .eecp-section-label,
        .eecp-page small,
        .eecp-page .eecp-mobile-summary-label {
          font-size: 14px !important;
          line-height: 1.5 !important;
        }

        .eecp-page table th,
        .eecp-page table td {
          font-size: 15.5px !important;
          line-height: 1.55 !important;
        }

        .eecp-page button,
        .eecp-page a {
          font-size: 15px !important;
          line-height: 1.4 !important;
        }

        .eecp-page .eecp-hero-description,
        .eecp-page .eecp-final-description {
          font-size: 18px !important;
          line-height: 1.7 !important;
        }

        .eecp-hero-description {
          font-size: 19px !important;
          line-height: 1.78 !important;
          max-width: 590px !important;
        }

        /* =========================================================
           EECP SPECIALIST CARD — PHOTO + QUALIFICATIONS (desktop base)
           ========================================================= */
        .eecp-profile-link-section {
          padding: 26px 0 !important;
        }

        .eecp-profile-link-inner {
          display: grid !important;
          grid-template-columns: 112px minmax(0,1fr) auto !important;
          align-items: center !important;
          gap: 22px !important;
          min-height: 132px !important;
          padding: 16px 20px !important;
          border-radius: 22px !important;
          width: min(1220px, calc(100% - 40px));
          margin: 0 auto;
          background: #ffffff;
          border: 1px solid rgba(13,129,130,0.18);
          box-shadow: 0 12px 32px rgba(3,56,61,0.08);
        }

        .eecp-profile-link-photo {
          width: 112px;
          height: 112px;
          overflow: hidden;
          border-radius: 18px;
          background: #E8F5F3;
          border: 1px solid rgba(13,129,130,.16);
          box-shadow: 0 10px 24px rgba(13,129,130,.10);
        }

        .eecp-profile-link-photo img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
        }

        .eecp-profile-link-copy {
          display: block !important;
          min-width: 0;
        }

        .eecp-profile-link-copy > span {
          display: block;
          margin-bottom: 5px;
          color: #0D8182 !important;
          font-size: 10px !important;
          line-height: 1.3;
          font-weight: 900 !important;
          letter-spacing: .12em !important;
          text-transform: uppercase;
        }

        .eecp-profile-link-copy > strong {
          display: block;
          margin: 0;
          color: #0D8182 !important;
          font-family: ${C.fD};
          font-size: clamp(24px,2.4vw,32px) !important;
          line-height: 1.08 !important;
          font-weight: 400 !important;
        }

        .eecp-profile-link-copy > b {
          display: block;
          margin-top: 5px;
          color: #075F63;
          font-size: 14px;
          line-height: 1.4;
          font-weight: 800;
        }

        .eecp-profile-link-copy > p {
          margin: 6px 0 0;
          color: #4A6B67;
          font-size: 14px;
          line-height: 1.45;
          font-weight: 700;
        }

        .eecp-profile-link-copy > small {
          display: block;
          margin-top: 5px;
          color: #68827F;
          font-size: 12.5px;
          line-height: 1.4;
          font-weight: 600;
        }

        .eecp-profile-link-button {
          min-height: 44px;
          padding: 0 21px;
          border-radius: 999px;
          background: #0D8182;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
          transition: transform .2s ease, box-shadow .2s ease;
          box-shadow: 0 12px 28px rgba(13,129,130,0.22);
        }

        .eecp-profile-link-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 17px 36px rgba(13,129,130,0.3);
        }

        /* =========================================================
           HERO ACTION BUTTONS — single source of truth
           ========================================================= */
        .eecp-btn-primary,
        .eecp-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 54px;
          padding: 0 30px;
          border-radius: 999px;
          font-family: "DM Sans", sans-serif;
          font-size: 14px;
          font-weight: 900;
          text-decoration: none;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
          white-space: nowrap;
        }

        .eecp-btn-primary {
          background: #FFFFFF;
          color: #0D8182;
          border: 1px solid rgba(255,255,255,0.85);
          box-shadow: 0 16px 42px rgba(0,0,0,0.18);
        }
        .eecp-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 22px 54px rgba(0,0,0,0.24);
        }

        .eecp-btn-secondary {
          background: rgba(255,255,255,0.10);
          color: #FFFFFF;
          border: 1.5px solid rgba(255,255,255,0.55);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .eecp-btn-secondary:hover {
          background: rgba(255,255,255,0.18);
          transform: translateY(-2px);
        }

        .eecp-btn-primary svg,
        .eecp-btn-secondary svg {
          flex-shrink: 0;
        }

        /* =========================================================
           MOBILE (≤700px) — ONE CONSOLIDATED BLOCK
           This is the single, authoritative mobile ruleset for the
           hero, specialist strip, at-a-glance summary, section
           accordion list and final CTA. No other @media(max-width:700)
           blocks exist in this file — keep it that way when editing.
           ========================================================= */
        @media (max-width: 700px) {

          /* ---------- HERO ---------- */
          .eecp-page .eecp-hero-section {
            min-height: auto !important;
            padding: 0 !important;
            display: flex !important;
            align-items: center !important;
            background: #0D8182 !important;
          }

          .eecp-page .eecp-hero-inner {
            width: calc(100% - 24px) !important;
            margin: 0 auto !important;
            padding: 40px 0 34px !important;
          }

          .eecp-page .eecp-hero-grid {
            display: block !important;
          }

          .eecp-page .eecp-hero-grid > div:first-child {
            width: 100% !important;
            padding: 0 !important;
            background: transparent !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            overflow: visible !important;
          }

          /* Hide the right-side visual card entirely on phones */
          .eecp-page .eecp-hero-grid > div:nth-child(2) {
            display: none !important;
          }

          .eecp-page .eecp-hero-grid h1 {
            margin: 0 !important;
            max-width: 360px !important;
            color: #FFFFFF !important;
            font-size: clamp(36px, 10.5vw, 48px) !important;
            line-height: 1.0 !important;
            letter-spacing: -0.04em !important;
            text-shadow: 0 14px 34px rgba(0,0,0,.22) !important;
          }

          .eecp-page .eecp-hero-grid h1 em {
            display: block !important;
            margin-top: 3px !important;
            color: #F1DCA8 !important;
            font-size: inherit !important;
            font-style: italic !important;
          }

          .eecp-hero-description {
            display: block !important;
            max-width: 100% !important;
            margin: 16px 0 24px !important;
            color: rgba(255,255,255,.90) !important;
            font-size: 15.5px !important;
            line-height: 1.62 !important;
          }

          /* Buttons: full-width, stacked, clearly differentiated */
          .eecp-page .eecp-hero-actions {
            display: flex !important;
            flex-direction: column !important;
            gap: 10px !important;
            margin: 0 0 28px !important;
          }

          .eecp-page .eecp-hero-actions .eecp-btn-primary,
          .eecp-page .eecp-hero-actions .eecp-btn-secondary {
            width: 100% !important;
            height: 52px !important;
            font-size: 14.5px !important;
          }

          /* Stats row stays compact and legible */
          .eecp-page .eecp-hero-stats {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0,1fr)) !important;
            gap: 8px !important;
            max-width: 100% !important;
          }

          .eecp-page .eecp-hero-stats > div {
            padding: 12px 6px !important;
            min-height: 70px !important;
            border-radius: 14px !important;
          }

          .eecp-page .eecp-hero-stats strong {
            font-size: 19px !important;
          }

          .eecp-page .eecp-hero-stats span {
            font-size: 8px !important;
            letter-spacing: .05em !important;
            line-height: 1.25 !important;
          }

          .eecp-page .eecp-hero-section > div:first-child > img {
            object-position: center 32% !important;
          }

          .eecp-page .eecp-hero-section > div:first-child > div:nth-child(2) {
            background: linear-gradient(
              180deg,
              rgba(3,56,61,.92) 0%,
              rgba(6,96,104,.84) 55%,
              rgba(13,129,130,.90) 100%
            ) !important;
          }

          /* ---------- SPECIALIST STRIP ---------- */
          .eecp-profile-link-section {
            padding: 14px 0 !important;
          }

          .eecp-profile-link-inner {
            width: calc(100% - 24px) !important;
            grid-template-columns: 88px minmax(0,1fr) !important;
            grid-template-areas:
              "photo copy"
              "button button" !important;
            gap: 12px 14px !important;
            min-height: 0 !important;
            padding: 14px !important;
            border-radius: 17px !important;
          }

          .eecp-profile-link-photo {
            grid-area: photo;
            width: 88px;
            height: 104px;
            border-radius: 14px;
          }

          .eecp-profile-link-copy {
            grid-area: copy;
          }

          .eecp-profile-link-copy > span {
            font-size: 9px !important;
            margin-bottom: 4px;
          }

          .eecp-profile-link-copy > strong {
            font-size: 21px !important;
            line-height: 1.08 !important;
          }

          .eecp-profile-link-copy > b {
            margin-top: 4px;
            font-size: 13.5px;
            line-height: 1.35;
          }

          .eecp-profile-link-copy > p {
            margin-top: 5px;
            font-size: 13.5px;
            line-height: 1.4;
          }

          .eecp-profile-link-copy > small {
            margin-top: 4px;
            font-size: 12px;
            line-height: 1.35;
          }

          .eecp-profile-link-button {
            grid-area: button;
            width: 100%;
            min-height: 44px !important;
            font-size: 12.5px !important;
          }

          /* ---------- AT-A-GLANCE SUMMARY ---------- */
          .eecp-mobile-summary {
            display: block !important;
            padding: 22px 12px 8px !important;
            background: #F7FBFA !important;
          }

          .eecp-mobile-summary-inner {
            width: 100%;
            margin: 0 auto;
          }

          .eecp-mobile-summary-label {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 12px;
            color: #0D8182;
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1.2px;
            text-transform: uppercase;
          }

          .eecp-mobile-summary-label::before {
            content: "";
            width: 24px;
            height: 1px;
            background: #0D8182;
          }

          .eecp-mobile-summary-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0,1fr));
            gap: 8px;
          }

          .eecp-mobile-summary-grid strong {
            min-height: 46px;
            display: flex;
            align-items: center;
            padding: 10px 11px;
            border: 1px solid rgba(13,129,130,.15);
            border-radius: 11px;
            background: #FFFFFF;
            color: #0D8182;
            font-size: 12px;
            font-weight: 800;
            line-height: 1.3;
            box-shadow: 0 7px 18px rgba(13,129,130,.06);
          }

          /* ---------- SECTION ACCORDION LIST ---------- */
          .eecp-page .eecp-compact-sections {
            padding: 18px 0 28px !important;
            background: linear-gradient(180deg,#F7FBFA 0%,#EDF7F6 100%) !important;
          }

          .eecp-page .eecp-compact-sections-inner {
            width: calc(100% - 24px) !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 9px !important;
          }

          .eecp-page .eecp-compact-toggle,
          .eecp-page .eecp-compact-toggle.open {
            width: 100% !important;
            min-height: 0 !important;
            grid-column: auto !important;
            border: 1px solid rgba(13,129,130,.16) !important;
            border-left: 3px solid #0D8182 !important;
            border-radius: 14px !important;
            background: #FFFFFF !important;
            box-shadow: 0 8px 22px rgba(3,56,61,.07) !important;
            transform: none !important;
            overflow: hidden !important;
          }

          .eecp-page .eecp-compact-toggle::before {
            content: none !important;
          }

          .eecp-page .eecp-compact-toggle.open {
            border-left-color: #D7B56D !important;
            border-color: rgba(215,181,109,.56) !important;
            box-shadow: 0 12px 30px rgba(3,56,61,.10) !important;
          }

          /* No thumbnails on phones — keep the row compact */
          .eecp-page .eecp-compact-toggle-thumb {
            display: none !important;
          }

          .eecp-page .eecp-compact-toggle-button {
            width: 100% !important;
            min-height: 68px !important;
            height: auto !important;
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 14px !important;
            padding: 13px 14px 13px 16px !important;
            border: 0 !important;
            background: #FFFFFF !important;
            text-align: left !important;
          }

          .eecp-page .eecp-compact-toggle.open .eecp-compact-toggle-button {
            background:
              linear-gradient(
                90deg,
                rgba(215,181,109,.09) 0%,
                rgba(13,129,130,.035) 100%
              ) !important;
            border-bottom: 1px solid rgba(13,129,130,.10) !important;
          }

          .eecp-page .eecp-compact-toggle-copy {
            width: auto !important;
            min-width: 0 !important;
            flex: 1 1 auto !important;
            display: block !important;
            margin: 0 !important;
          }

          .eecp-page .eecp-compact-toggle-copy strong {
            width: 100% !important;
            display: block !important;
            margin: 0 !important;
            color: #075F63 !important;
            -webkit-text-fill-color: #075F63 !important;
            font-family: ${C.fB} !important;
            font-size: 16.5px !important;
            font-weight: 900 !important;
            line-height: 1.25 !important;
            letter-spacing: 0 !important;
            text-align: left !important;
            white-space: normal !important;
          }

          .eecp-page .eecp-compact-toggle-copy small {
            display: block !important;
            width: 100% !important;
            max-width: 250px !important;
            margin: 4px 0 0 !important;
            color: #607B78 !important;
            -webkit-text-fill-color: #607B78 !important;
            font-size: 12.5px !important;
            font-weight: 600 !important;
            line-height: 1.4 !important;
            white-space: normal !important;
          }

          .eecp-page .eecp-compact-toggle-icon {
            position: static !important;
            width: 32px !important;
            height: 32px !important;
            min-width: 32px !important;
            flex: 0 0 32px !important;
            display: grid !important;
            place-items: center !important;
            margin: 0 !important;
            border-radius: 50% !important;
            background: #0D8182 !important;
            color: #FFFFFF !important;
            font-size: 18px !important;
            font-weight: 700 !important;
            line-height: 1 !important;
            box-shadow: 0 6px 16px rgba(13,129,130,.18) !important;
          }

          .eecp-page .eecp-compact-toggle.open .eecp-compact-toggle-icon {
            background: #D7B56D !important;
            color: #03383D !important;
          }

          /* Expanded section body */
          .eecp-page .eecp-compact-toggle.open .eecp-compact-toggle-inner {
            padding: 14px !important;
          }

          .eecp-page .eecp-compact-toggle-inner img,
          .eecp-page .eecp-compact-toggle-inner picture,
          .eecp-page .eecp-compact-toggle-inner video {
            display: none !important;
          }

          .eecp-page .eecp-compact-toggle-inner .eecp-split-grid,
          .eecp-page .eecp-compact-toggle-inner .eecp-qualify-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
            padding: 12px !important;
          }

          .eecp-page .eecp-compact-toggle-inner .eecp-light-section,
          .eecp-page .eecp-compact-toggle-inner .eecp-brand-section {
            padding: 22px 0 !important;
          }

          .eecp-page .eecp-compact-toggle-inner h2 {
            font-size: 26px !important;
            line-height: 1.1 !important;
          }

          .eecp-page .eecp-compact-toggle-inner h3 {
            font-size: 18px !important;
          }

          .eecp-page .eecp-compact-toggle-inner p,
          .eecp-page .eecp-compact-toggle-inner li,
          .eecp-page .eecp-compact-toggle-inner span:not(.eecp-compact-toggle-icon) {
            font-size: 15px !important;
            line-height: 1.6 !important;
          }

          /* ---------- COMPARISON TABLE → stacked cards ---------- */
          .eecp-comparison-inner {
            width: calc(100% - 8px) !important;
          }

          .eecp-comparison-table-wrap {
            width: 100% !important;
            overflow: visible !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }

          .eecp-page .eecp-comparison-section table {
            width: 100% !important;
            min-width: 0 !important;
            table-layout: fixed !important;
            border-collapse: separate !important;
            border-spacing: 0 14px !important;
          }

          .eecp-page .eecp-comparison-section thead {
            display: none !important;
          }

          .eecp-page .eecp-comparison-section tbody {
            display: grid !important;
            gap: 14px !important;
            width: 100%;
          }

          .eecp-page .eecp-comparison-section tbody tr {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            width: 100% !important;
            max-width: 100% !important;
            overflow: hidden !important;
            border: 1px solid rgba(255,255,255,0.22) !important;
            border-radius: 20px !important;
            background: rgba(255,255,255,0.09) !important;
            box-shadow: 0 14px 34px rgba(3,56,61,0.14) !important;
          }

          .eecp-page .eecp-comparison-section tbody td {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            padding: 14px !important;
            background: transparent !important;
            border-bottom: none !important;
            white-space: normal !important;
            font-size: 13px !important;
            line-height: 1.5 !important;
          }

          .eecp-page .eecp-comparison-section tbody td:nth-child(1) {
            grid-column: 1 / -1 !important;
            color: #FFFFFF !important;
            font-weight: 900 !important;
            font-size: 13.5px !important;
            background: rgba(255,255,255,0.08) !important;
            border-bottom: 1px solid rgba(255,255,255,0.14) !important;
          }

          .eecp-page .eecp-comparison-section tbody td:nth-child(2) {
            color: #F1DCA8 !important;
            background: rgba(215,181,109,0.07) !important;
            border-right: 1px solid rgba(255,255,255,0.14) !important;
          }

          .eecp-page .eecp-comparison-section tbody td:nth-child(3) {
            color: rgba(255,255,255,0.88) !important;
          }

          .eecp-page .eecp-comparison-section tbody td::before {
            display: block;
            margin-bottom: 4px;
            color: rgba(255,255,255,0.62);
            font-family: "DM Sans", sans-serif;
            font-size: 9px;
            font-weight: 900;
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }

          .eecp-page .eecp-comparison-section tbody td:nth-child(2)::before {
            content: "EECP";
            color: #F1DCA8;
          }

          .eecp-page .eecp-comparison-section tbody td:nth-child(3)::before {
            content: "Surgery";
          }

          .eecp-page .eecp-comparison-section tbody td > span:first-child {
            display: none;
          }

          /* ---------- FINAL CTA ---------- */
          .eecp-page .eecp-final-description,
          .eecp-page .eecp-contact-box {
            display: none !important;
          }

          .eecp-page section:has(.eecp-final-description) {
            padding-top: 40px !important;
            padding-bottom: 40px !important;
          }

          .eecp-page section:has(.eecp-final-description) h2 {
            font-size: 31px !important;
            margin-bottom: 18px !important;
          }

          .eecp-page section:has(.eecp-final-description) [style*="marginBottom: 52"] {
            margin-bottom: 0 !important;
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
          }

          .eecp-page section:has(.eecp-final-description) a {
            width: 100% !important;
            height: 46px !important;
            padding: 0 8px !important;
            justify-content: center !important;
            font-size: 11px !important;
            text-align: center !important;
          }

          /* ---------- GENERAL TYPE SCALE ---------- */
          .eecp-page h2 {
            font-size: clamp(26px, 8vw, 34px) !important;
          }

          .eecp-page p {
            font-size: 15.5px !important;
            line-height: 1.62 !important;
          }
        }

        @media (max-width: 420px) {
          .eecp-page .eecp-hero-actions {
            grid-template-columns: 1fr !important;
          }

          .eecp-mobile-summary-grid {
            grid-template-columns: 1fr !important;
          }

          .eecp-profile-link-inner {
            grid-template-columns: 96px minmax(0,1fr) !important;
            gap: 13px 14px !important;
            padding: 14px !important;
          }

          .eecp-profile-link-photo {
            width: 96px !important;
            height: 118px !important;
          }
        }

        /* =========================================================
           FINAL MOBILE COMPACTNESS FIX
           - Smaller hero text
           - Less hero vertical space
           - Compact accordion cards
           - Remove large empty areas
           ========================================================= */
        @media (max-width: 900px) {
          .eecp-page .eecp-hero-inner {
            padding-top: 30px !important;
            padding-bottom: 28px !important;
          }

          .eecp-page .eecp-hero-grid h1 {
            max-width: 330px !important;
            font-size: clamp(31px, 8.4vw, 40px) !important;
            line-height: 1.02 !important;
            letter-spacing: -0.035em !important;
          }

          .eecp-hero-description {
            margin: 14px 0 20px !important;
            font-size: 14.5px !important;
            line-height: 1.55 !important;
          }

          .eecp-page .eecp-hero-actions {
            gap: 8px !important;
            margin-bottom: 20px !important;
          }

          .eecp-page .eecp-hero-actions .eecp-btn-primary,
          .eecp-page .eecp-hero-actions .eecp-btn-secondary {
            height: 48px !important;
            min-height: 48px !important;
            font-size: 13.5px !important;
          }

          .eecp-page .eecp-compact-sections {
            padding-top: 12px !important;
            padding-bottom: 18px !important;
          }

          .eecp-page .eecp-compact-sections-inner {
            width: calc(100% - 24px) !important;
            gap: 8px !important;
          }

          .eecp-page .eecp-compact-toggle,
          .eecp-page .eecp-compact-toggle.open {
            min-height: 0 !important;
            height: auto !important;
            border-radius: 13px !important;
          }

          .eecp-page .eecp-compact-toggle-button {
            width: 100% !important;
            min-height: 76px !important;
            height: auto !important;
            padding: 12px 14px !important;
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 12px !important;
          }

          .eecp-page .eecp-compact-toggle-thumb {
            display: none !important;
          }

          .eecp-page .eecp-compact-toggle-copy {
            display: block !important;
            flex: 1 1 auto !important;
            min-width: 0 !important;
            margin: 0 !important;
          }

          .eecp-page .eecp-compact-toggle-copy strong {
            display: block !important;
            margin: 0 !important;
            font-family: ${C.fB} !important;
            font-size: 16px !important;
            font-weight: 900 !important;
            line-height: 1.2 !important;
            letter-spacing: 0 !important;
          }

          .eecp-page .eecp-compact-toggle-copy small {
            display: block !important;
            max-width: 290px !important;
            margin-top: 3px !important;
            font-size: 12px !important;
            font-weight: 600 !important;
            line-height: 1.32 !important;
          }

          .eecp-page .eecp-compact-toggle-icon {
            position: static !important;
            width: 30px !important;
            height: 30px !important;
            min-width: 30px !important;
            flex: 0 0 30px !important;
            margin: 0 !important;
            font-size: 17px !important;
          }
        }

        @media (max-width: 700px) {
          .eecp-page .eecp-hero-inner {
            padding-top: 26px !important;
            padding-bottom: 24px !important;
          }

          .eecp-page .eecp-hero-grid h1 {
            max-width: 310px !important;
            font-size: clamp(30px, 8vw, 38px) !important;
          }

          .eecp-hero-description {
            margin-top: 12px !important;
            margin-bottom: 18px !important;
            font-size: 14px !important;
            line-height: 1.52 !important;
          }

          .eecp-page .eecp-compact-toggle-button {
            min-height: 72px !important;
            padding: 11px 13px 11px 14px !important;
          }

          .eecp-page .eecp-compact-toggle-copy strong {
            font-size: 15.5px !important;
          }

          .eecp-page .eecp-compact-toggle-copy small {
            max-width: 250px !important;
            font-size: 11.5px !important;
            line-height: 1.3 !important;
          }

          .eecp-page .eecp-compact-toggle-icon {
            width: 29px !important;
            height: 29px !important;
            min-width: 29px !important;
            flex-basis: 29px !important;
            font-size: 16px !important;
          }
        }

        @media (max-width: 420px) {
          .eecp-page .eecp-hero-grid h1 {
            max-width: 285px !important;
            font-size: 30px !important;
          }

          .eecp-page .eecp-compact-toggle-button {
            min-height: 68px !important;
            padding: 10px 12px !important;
          }

          .eecp-page .eecp-compact-toggle-copy strong {
            font-size: 15px !important;
          }

          .eecp-page .eecp-compact-toggle-copy small {
            font-size: 11px !important;
            line-height: 1.28 !important;
          }
        }

`}</style>
    </>
  );
}