import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import ContactFooter from "../../components/home/ContactFooter";
// Local images — keep these in your src/assets/esmi folder and adjust paths if needed.
import heroImg from "../../assets/images/Specialities/esmi/esmi-hero-sports-medicine.jpg";
import arthroscopyImg from "../../assets/images/Specialities/esmi/arthroscopy-suite.jpg";
import rehabImg from "../../assets/images/Specialities/esmi/download (2).jpg";
import physioImg from "../../assets/images/Specialities/esmi/physio-assessment.jpg";
import regenerativeImg from "../../assets/images/Specialities/esmi/Recovering from Sports Injuries with Physical Therapy_ A Comprehensive Guide.jpg";
import premiumSuiteImg from "../../assets/images/Specialities/esmi/premium-suite.jpg";
import drAkshayImage from "../../assets/images/Doctors/New folder/Dr Akshay Danda, Sports Medicine and Arthroscopy.png";
import drBarathImage from "../../assets/images/Doctors/New folder/Dr Barath Suresh Orthopedics.jpeg";
import launchImg1 from "../../assets/images/Specialities/esmi/launch/IRN01588.jpg";
import launchImg2 from "../../assets/images/Specialities/esmi/launch/IRN01567.JPG";
import launchImg3 from "../../assets/images/Specialities/esmi/launch/IRN01471.jpg";
import launchImg4 from "../../assets/images/Specialities/esmi/launch/IRN01517.JPG";
import launchImg5 from "../../assets/images/Specialities/esmi/launch/IRN01509.JPG";
import launchImg6 from "../../assets/images/Specialities/esmi/launch/IRN01867.JPG";
// ─── BRAND COLORS ────────────────────────────────────────────────────────
const C = {
  teal: "#0D8182",
  tealDark: "#0D8182",
  tealDeep: "#0D8182",
  tealMid: "#0D8182",
  tealGlow: "#8FD9D9",
  tealSoft: "rgba(13,129,130,0.14)",
  tealFaint: "rgba(13,129,130,0.08)",
  gold: "#D7B56D",
  goldLight: "#C9A557",
  goldPale: "#E9D8A8",
  goldFaint: "rgba(215,181,109,0.12)",
  white: "#ffffff",
  offWhite: "#F3FBFA",
  ink: "#0D8182",
  bodyDark: "#0D8182",
  bodyMid: "#557171",
  bodyLight: "#D5EEEE",
  border: "rgba(13,129,130,0.16)",
  borderLight: "rgba(255,255,255,0.16)",
  fD: '"DM Serif Display","Playfair Display",Georgia,serif',
  fB: '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};

const NAV_ITEMS = [
  { id: "services", label: "Services", icon: "01" },
  { id: "conditions", label: "Conditions", icon: "02" },
  { id: "why", label: "Why ESMI", icon: "03" },
  { id: "appointment", label: "Book", icon: "04" },
];

// ─── UTILS ───────────────────────────────────────────────────────────────
function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const ob = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(true);
          ob.disconnect();
        }
      },
      { threshold }
    );

    ob.observe(el);
    return () => ob.disconnect();
  }, [threshold]);

  return [ref, vis];
}

function useScrollActive(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const ob = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-24% 0px -58% 0px", threshold: [0.16, 0.28, 0.42] }
    );

    sections.forEach((section) => ob.observe(section));
    return () => ob.disconnect();
  }, [ids]);

  return active;
}

function FadeIn({ children, delay = 0, dir = "up", style = {}, className = "" }) {
  const [ref, vis] = useFadeIn();
  const ty = dir === "up" ? "34px" : dir === "down" ? "-24px" : "0";
  const tx = dir === "left" ? "-34px" : dir === "right" ? "34px" : "0";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translate3d(0,0,0)" : `translate3d(${tx},${ty},0)`,
        transition: `opacity .78s cubic-bezier(.2,.8,.2,1) ${delay}ms, transform .78s cubic-bezier(.2,.8,.2,1) ${delay}ms`,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function useCounter(to, duration = 1200) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const ob = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        ob.disconnect();
        let start = null;
        const step = (ts) => {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          setVal(Math.round(progress * to));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    ob.observe(el);
    return () => ob.disconnect();
  }, [to, duration]);

  return [ref, val];
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── ICON COMPONENTS ─────────────────────────────────────────────────────
function IcoArrow({ size = 14, color = C.white }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function IcoWhatsApp({ size = 20, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
    </svg>
  );
}

function IcoChevron({ size = 16, color = C.gold, down = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: down ? "rotate(90deg)" : "none" }} aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function IcoPlus({ size = 16, color = C.goldPale, rotate = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" style={{ transition: "transform .3s ease", transform: rotate ? "rotate(45deg)" : "none" }} aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function IcoPulse({ size = 48, color = C.goldPale }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 36" fill="none" aria-hidden="true">
      <path d="M2 19h17l6-13 10 28 10-21 7 10h14l6-9 7 9h19" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IcoJoint({ size = 30, color = C.teal }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="18" cy="16" r="8" stroke={color} strokeWidth="3" />
      <circle cx="30" cy="32" r="8" stroke={color} strokeWidth="3" />
      <path d="M22 22l4 4" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// ─── SHARED UI ───────────────────────────────────────────────────────────
function Tag({ children, dark = false }) {
  return (
    <span className={dark ? "tag tag-dark" : "tag"}>
      <span />
      {children}
    </span>
  );
}

function GlassCard({ children, dark = true, className = "", style = {} }) {
  return (
    <div className={`${dark ? "glass-card glass-dark" : "glass-card glass-light"} ${className}`} style={style}>
      {children}
    </div>
  );
}

function ImagePanel({ src, alt, label, className = "" }) {
  return (
    <div className={`image-panel ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      <div className="image-panel__shine" />
      {label && <span>{label}</span>}
    </div>
  );
}

// ─── SIDE QUICK ACCESS NAV ───────────────────────────────────────────────
function QuickAccessDock() {
  const active = useScrollActive(NAV_ITEMS.map((item) => item.id));

  return (
    <nav className="quick-dock" aria-label="Quick access page sections">
      <span className="quick-dock__title">Quick Access</span>
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={isActive ? "quick-dock__item is-active" : "quick-dock__item"}
            aria-current={isActive ? "true" : undefined}
            type="button"
          >
            <span className="quick-dock__num">{item.icon}</span>
            <span className="quick-dock__label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────
function Hero() {
  const [[r1, v1], [r2, v2], [r3, v3], [r4, v4]] = [
    useCounter(1000),
    useCounter(6),
    useCounter(4, 800),
    useCounter(1, 600),
  ];

  return (
    <section id="hero" className="hero-section">
      <div className="clinical-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-a" aria-hidden="true" />
      <div className="hero-orb hero-orb-b" aria-hidden="true" />

      <div className="wrap hero-wrap">
        <div className="hero-grid">
          <FadeIn dir="left">
            <Tag dark>A Centre of Excellence · Excelcare Hospital, Banashankari</Tag>
            <h1 className="hero-title">
              Sports medicine
              <br />
              for <em>every body.</em>
            </h1>
            <p className="hero-copy">
              Surgery, regenerative therapies, and sports-grade rehabilitation — under one roof, by one team. Built for athletes. Open to anyone who moves.
            </p>

            <div className="hero-pills">
              {["Expert Specialists", "Advanced Rehabilitation", "Regenerative Therapies", "Injury Prevention"].map((pill) => (
                <span key={pill}>{pill}</span>
              ))}
            </div>

            <div className="hero-actions">
              <a className="btn btn-whatsapp" href="https://wa.me/916362496493?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20ESMI.">
                <IcoWhatsApp size={20} /> WhatsApp Us
              </a>
              <button className="btn btn-ghost" onClick={() => scrollTo("services")} type="button">
                Explore Services <IcoArrow size={13} />
              </button>
            </div>
          </FadeIn>

          <FadeIn delay={120} dir="right">
            <div className="hero-visual-shell tilt-card">
              <ImagePanel src={heroImg} alt="Sports medicine specialist assessing an athlete in a premium clinical environment" label="Sports-grade assessment" className="hero-image" />

              <GlassCard className="hero-stats-panel">
                <div className="stats-grid">
                  {[
                    [r1, v1, "1000+", "Individual ACL Reconstructions"],
                    [r2, v2, "6+", "Joint Specialties Covered"],
                    [r3, v3, "4K", "HD Surgical Imaging System"],
                    [r4, v4, "1", "Dedicated Coordinator for Everything"],
                  ].map(([ref, value, label, desc]) => (
                    <div className="stat-card" key={desc}>
                      <strong ref={ref}>{label.includes("K") || label === "1" ? label : `${value}${label.replace(/\d+/, "")}`}</strong>
                      <span>{desc}</span>
                    </div>
                  ))}
                </div>
                
              </GlassCard>
            </div>
          </FadeIn>
        </div>
      </div>

      <a className="whatsapp-float" href="https://wa.me/916362496493" aria-label="Chat on WhatsApp">
        <IcoWhatsApp size={26} />
      </a>
    </section>
  );
}



// ─── ESMI LAUNCH HIGHLIGHTS ────────────────────────────────────────────────
const LAUNCH_IMAGES = [
  launchImg1,
  launchImg2,
  launchImg3,
  launchImg4,
  launchImg5,
  launchImg6,
];

function LaunchHighlights() {
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <section className="launch-highlights-section" aria-labelledby="launch-highlights-title">
      <div className="wrap">
        <FadeIn>
          <div className="launch-highlights-head">
            <div>
              <Tag>ESMI Launch Highlights</Tag>

              <h2 id="launch-highlights-title" className="section-title dark">
                A new era of movement
                <em> has begun.</em>
              </h2>

              <p className="section-copy dark">
                Highlights from the inauguration of ExcelCare Sports Medicine Institute
                and our advanced Physiotherapy Department.
              </p>
            </div>

            <div className="launch-highlights-badge">
              <span>INAUGURATED BY</span>
              <strong>Mr. Anil Kumble</strong>
              <small>Former Captain & Indian Cricket Icon</small>
            </div>
          </div>
        </FadeIn>

        <div className="launch-gallery">
          <button
            type="button"
            className="launch-gallery__featured"
            onClick={() => setActivePhoto((activePhoto + 1) % LAUNCH_IMAGES.length)}
            aria-label="Show next launch photograph"
          >
            <img
              src={LAUNCH_IMAGES[activePhoto]}
              alt={`ESMI inauguration highlight ${activePhoto + 1}`}
            />
            <div className="launch-gallery__featured-overlay" />

            <div className="launch-gallery__featured-copy">
              <span>LAUNCH DAY</span>
              <strong>ExcelCare Sports Medicine Institute</strong>
              <small>
                Photo {String(activePhoto + 1).padStart(2, "0")} / {String(LAUNCH_IMAGES.length).padStart(2, "0")}
              </small>
            </div>
          </button>

          <div className="launch-gallery__thumbs">
            {LAUNCH_IMAGES.map((image, index) => (
              <button
                key={index}
                type="button"
                className={activePhoto === index ? "launch-thumb is-active" : "launch-thumb"}
                onClick={() => setActivePhoto(index)}
                aria-label={`View launch photograph ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`ESMI launch gallery thumbnail ${index + 1}`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="launch-highlights-mobile-note">
          Swipe / tap the images to explore launch highlights.
        </div>
      </div>
    </section>
  );
}


// ─── SPORTS MEDICINE PARTNERSHIPS ────────────────────────────────────────
function SportsMedicinePartner() {
  return (
    <section
      className="sports-partner-section"
      aria-labelledby="sports-partner-title"
    >
      <div className="wrap">
        <FadeIn>
          <div className="sports-partner-head">
            <Tag>Sports Medicine Partnerships</Tag>

            <h2 id="sports-partner-title" className="section-title dark">
              Trusted by <em>athletes and clubs.</em>
            </h2>

            <p className="section-copy dark">
              ESMI partners with sporting organisations to support athlete health,
              performance, recovery and safe return to play.
            </p>
          </div>
        </FadeIn>

        <div className="sports-partner-grid">
          <FadeIn>
            <article className="sports-partner-card">
              <span className="sports-partner-label">Event Partnership</span>

              <h3>
                ESMI x <em>Bergman Triathlon 2026</em>
              </h3>

              <p>
                Proud sports medicine partner for Bergman Triathlon 2026 —
                supporting athletes through preparation, performance and recovery.
              </p>

              <div className="sports-partner-points">
                <span>Prepare</span>
                <span>Perform</span>
                <span>Recover</span>
              </div>
            </article>
          </FadeIn>

          <FadeIn delay={90}>
            <article className="sports-partner-card sports-partner-card--stride">
              <span className="sports-partner-label">Club Partnership</span>

              <h3>
                ESMI x <em>Stride Sports Football Club</em>
              </h3>

              <p>
                ESMI is appointed Official Medical & Sports Science Partner to
                Stride Sports Football Club, with Stride Sports FC named as
                ESMI&apos;s founding club partner.
              </p>

              <div className="sports-partner-points">
                <span>Player Injury Care</span>
                <span>Rehabilitation</span>
                <span>Return to Play</span>
                <span>Matchday Support</span>
              </div>

              <div className="sports-partner-support-copy">
                Registered players receive priority sports medicine access,
                injury assessment, rehabilitation and objective return-to-play
                support, with imaging coordination, telemedicine follow-up and
                matchday medical support coordinated through ESMI.
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── DOCTORS ASSOCIATED WITH THE SPECIALITY ───────────────────────────────
const ASSOCIATED_DOCTORS = [
  {
    name: "Dr. Akshay Dhanda",
    role: "Consultant Orthopaedician & Arthroscopy Surgeon",
    image: drAkshayImage,
    appointmentLink: "/book-appointment?doctor=Dr%20Akshay%20Dhanda",
  },
  {
    name: "Dr. Barath Suresh",
    role: "Consultant Orthopaedician & Arthroscopy Surgeon",
    image: drBarathImage,
    profileLink: "/doctors/dr-barath-suresh",
    appointmentLink: "/book-appointment?doctor=Dr%20Barath%20Suresh",
  },
];

function AssociatedDoctors() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || window.innerWidth > 767) return;
      const card = track.querySelector(".associated-doctor-card");
      if (!card) return;

      const step = card.getBoundingClientRect().width + 12;
      const nearEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      track.scrollTo({ left: nearEnd ? 0 : track.scrollLeft + step, behavior: "smooth" });
    }, 4200);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section className="associated-doctors-section" aria-labelledby="associated-doctors-title">
      <div className="wrap associated-doctors-wrap">
        <FadeIn>
          <div className="associated-doctors-heading">
            <Tag>Doctors Associated with the Speciality</Tag>
            <h2 id="associated-doctors-title" className="section-title dark">
              Meet your <em>sports medicine specialists.</em>
            </h2>
          </div>
        </FadeIn>

        <div
          ref={trackRef}
          className="associated-doctors-track"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => window.setTimeout(() => setPaused(false), 2500)}
        >
          {ASSOCIATED_DOCTORS.map((doctor, index) => (
            <FadeIn key={doctor.name} delay={index * 90}>
              <article className="associated-doctor-card">
                <img src={doctor.image} alt={doctor.name} />
                <div className="associated-doctor-copy">
                  <span>ESMI Consultant</span>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.role}</p>
                  <div className="associated-doctor-actions">
                    {doctor.profileLink && (
                      <Link className="doctor-profile-action" to={doctor.profileLink}>
                        View Doctor Profile <IcoArrow size={13} color={C.white} />
                      </Link>
                    )}
                    <Link className="doctor-appointment-action" to={doctor.appointmentLink}>
                      Request an Appointment
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES SECTION ─────────────────────────────────────────────────────
const SERVICES = [
  {
    num: "01",
    tag: "REPAIR",
    color: C.teal,
    title: "Arthroscopy Experts",
    sub: "Modern-day Keyhole Surgery.",
    body: "Arthroscopic and reconstructive procedures across knee, shoulder, hip, ankle and elbow. Small incisions, faster recovery, and home the same day where the procedure allows.",
    img: arthroscopyImg,
  },
  {
    num: "02",
    tag: "REJUVENATE",
    color: C.gold,
    title: "Heal First, Where You Can.",
    sub: "Real options before — and alongside — surgery.",
    body: "In-house preparation and ultrasound-guided delivery. PRP, BMAC, stem cell therapy, hyaluronic acid and prolotherapy.",
    img: regenerativeImg,
  },
  {
    num: "03",
    tag: "RECOVER",
    color: "#159798",
    title: "Sports-Grade Recovery.",
    sub: "Cleared by what you can do, not by the calendar.",
    body: "Force-plate testing, dynamometry, isokinetic testing. Game Ready compression and cold therapy. Electrotherapy, laser and dry needling.",
    img: rehabImg,
  },
];

function Services() {
  const [hov, setHov] = useState(null);

  return (
    <section id="services" className="section section-dark services-section">
      <div className="section-glow section-glow-right" aria-hidden="true" />

      <div className="wrap">
        <FadeIn style={{ textAlign: "center", marginBottom: 56 }}>
          <Tag dark>What We Do</Tag>
          <h2 className="section-title light">
            Everything in <em>one place.</em>
          </h2>
          <p className="section-copy light center">
            The answer should fit you, not the other way around. We bring together surgery, biology and rehab — and let the right combination do the work.
          </p>
        </FadeIn>

        <div className="services-cards">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.num} delay={i * 80}>
              <article
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
                className={hov === i ? "service-card is-hovered" : "service-card"}
              >
                <ImagePanel src={service.img} alt={`${service.title} at ESMI`} label={service.tag} />
                <div className="service-card__body">
                  <div className="service-card__top">
                    <span className="service-card__num">{service.num}</span>
                    <span className="service-card__tag" style={{ borderColor: `${service.color}55`, color: hov === i ? C.goldPale : C.tealGlow }}>
                      {service.tag}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p className="service-card__sub">{service.sub}</p>
                  <p className="service-card__copy">{service.body}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 4R PATHWAY ──────────────────────────────────────────────────────────
const PATHWAY = [
  {
    step: "Relief",
    color: C.tealGlow,
    sub: "Pain relief & management",
    body: "Targeted pain management, inflammation control and supportive care to reduce pain and improve function.",
    items: ["Pain relief solutions", "Anti-inflammatory care", "Bracing & support", "Personalised treatment"],
  },
  {
    step: "Repair",
    color: "#8FD9D9",
    sub: "Surgical repair",
    body: "Advanced surgical expertise using minimally invasive techniques for precise repair and faster recovery.",
    items: ["Key-hole surgery", "Precision repair", "Proven safety standards", "Better outcomes"],
  },
  {
    step: "Rejuvenation",
    color: C.goldPale,
    sub: "Regenerative therapies",
    body: "Advanced regenerative therapies that harness the body's natural healing to restore tissues and enhance recovery.",
    items: ["PRP / Biologic therapies", "Tissue healing & regeneration", "Safe, natural & evidence-based", "Optimised healing"],
  },
  {
    step: "Recovery",
    color: C.tealGlow,
    sub: "Physiotherapy & rehabilitation",
    body: "Guided rehabilitation to restore mobility and strength through personalised physiotherapy programs.",
    items: ["Strength & mobility", "Functional recovery", "Movement re-education", "Return to sport stronger"],
  },
];

function Pathway() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const selected = PATHWAY[active];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % PATHWAY.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section className="section section-deep pathway-section" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)} onTouchEnd={() => window.setTimeout(() => setPaused(false), 2200)}>
      <div className="wrap">
        <FadeIn style={{ marginBottom: 52 }}>
          <Tag dark>Your Road to Recovery</Tag>
          <h2 className="section-title light">
            Our expertise, <em>your journey.</em>
          </h2>
          <p className="section-copy light">
            A comprehensive, patient-centered plan from pain relief to peak performance.
          </p>
        </FadeIn>

        <div className="pathway-layout">
          <FadeIn dir="left">
            <div className="pathway-tabs" role="tablist" aria-label="Recovery pathway">
              {PATHWAY.map((path, i) => (
                <button key={path.step} onClick={() => { setActive(i); setPaused(true); window.setTimeout(() => setPaused(false), 3000); }} className={active === i ? "pathway-tab is-active" : "pathway-tab"} type="button">
                  <span>0{i + 1}</span>
                  {path.step}
                </button>
              ))}
            </div>
          </FadeIn>

          <FadeIn key={active} dir="right">
            <GlassCard className="pathway-card">
              <div className="pathway-card__visual">
                <div className="pathway-ring">
                  <span>0{active + 1}</span>
                  <IcoPulse size={62} color={selected.color} />
                </div>
              </div>
              <div className="pathway-card__content">
                <h3 style={{ color: selected.color }}>{selected.step}</h3>
                <p className="pathway-sub">{selected.sub}</p>
                <p className="pathway-body">{selected.body}</p>
                <div className="pathway-items">
                  {selected.items.map((item) => (
                    <div key={item} className="pathway-item">
                      <span style={{ background: selected.color }} />
                      <strong>{item}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── CONDITIONS ──────────────────────────────────────────────────────────
const CONDITIONS = [
  {
    joint: "Knee",
    items: ["ACL & PCL / Ligament injuries", "Meniscus tears", "Runner's knee", "Patellar instability", "Cartilage damage"],
  },
  {
    joint: "Shoulder",
    items: ["Rotator cuff tears", "Shoulder dislocation / instability", "Frozen shoulder", "Shoulder impingement", "Labral tears"],
  },
  {
    joint: "Hip",
    items: ["Hip impingement", "Labral tears", "Groin sprain", "Trochanteric bursitis", "Hip pointer"],
  },
  {
    joint: "Ankle",
    items: ["Sprains that keep coming back", "Ligament injuries", "Tendon injuries", "Cartilage injuries", "Ankle fractures"],
  },
  {
    joint: "Elbow",
    items: ["Tennis elbow", "Golfer's elbow", "Ligament injuries", "Cubital tunnel syndrome", "Elbow stiffness"],
  },
  {
    joint: "Young Athletes",
    items: ["Growth-plate-safe surgery", "Osgood-Schlatter disease", "Sports overuse injuries", "Growth-related pain", "Return-to-sport programs"],
  },
];

function Conditions() {
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const sel = CONDITIONS[active];

  return (
    <section id="conditions" className="section section-light conditions-section">
      <div className="wrap">
        <FadeIn>
          <Tag>Conditions We Treat</Tag>
          <h2 className="section-title dark">
            All joints, <em>one destination.</em>
          </h2>
          <p className="section-copy dark">
            From a weekend twist that won't settle to a torn ligament that won't let you train — for adults, athletes and young athletes alike.
          </p>

          <button
            type="button"
            className={isOpen ? "conditions-toggle is-open" : "conditions-toggle"}
            onClick={() => setIsOpen((value) => !value)}
            aria-expanded={isOpen}
            aria-controls="conditions-panel"
          >
            <span>{isOpen ? "Hide conditions" : "View conditions we treat"}</span>
            <IcoPlus size={19} color={C.white} rotate={isOpen} />
          </button>
        </FadeIn>

        <div
          id="conditions-panel"
          className={isOpen ? "conditions-panel is-open" : "conditions-panel"}
          hidden={!isOpen}
        >
          <div className="cond-grid">
            <FadeIn dir="left">
              <div className="joint-selector">
                {CONDITIONS.map((condition, i) => (
                  <button key={condition.joint} onClick={() => setActive(i)} className={active === i ? "joint-btn is-active" : "joint-btn"} type="button">
                    <span><IcoJoint size={24} color={active === i ? C.white : C.teal} /> {condition.joint}</span>
                    <IcoChevron size={14} color={active === i ? "rgba(255,255,255,0.8)" : C.teal} />
                  </button>
                ))}
              </div>
            </FadeIn>

            <FadeIn key={active} dir="right">
              <div className="condition-card gloss-light-card">
                <div className="condition-card__head">
                  <div>
                    <span>Clinical focus</span>
                    <h3>{sel.joint} Conditions</h3>
                  </div>
                  <div className="condition-card__badge">{String(active + 1).padStart(2, "0")}</div>
                </div>
                <div className="condition-list">
                  {sel.items.map((item, i) => (
                    <div key={item} className="condition-item" style={{ transitionDelay: `${i * 35}ms` }}>
                      <span />
                      <strong>{item}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── WHY ESMI ─────────────────────────────────────────────────────────────
const WHY = [
  { num: "01", title: "Surgery only when you need it.", body: "We lay out every option honestly — surgery included — and let you choose. Many injuries respond beautifully to PRP, BMAC, or targeted rehab, and we'll tell you when that's the case." },
  { num: "02", title: "Your rehab is yours.", body: "No generic protocols. Our physios train directly under the surgeon and the rehab is built around your body, your sport and your timeline." },
  { num: "03", title: "Cleared by what you can do.", body: "Not by the calendar. We return you because the force plate, the dynamometer and the return-to-sport battery say you're ready — not because six weeks have passed." },
  { num: "04", title: "A thousand ACL reconstructions.", body: "Volume that becomes expertise. Over a thousand individual ACL reconstructions by our lead surgeon — alongside the full range of arthroscopic procedures, from shoulder to ankle." },
  { num: "05", title: "State-of-the-art operation theatres.", body: "Equipped with advanced surgical technology, precision imaging systems and modern infrastructure to support safe and efficient procedures." },
  { num: "06", title: "High-Definition Surgical Imaging.", body: "Latest 4K Camera System & OLED Screens for Precision Imaging and Enhanced Surgical Visualization." },
  { num: "07", title: "Excellent nursing care.", body: "Round-the-clock compassionate care with a strong focus on patient comfort, safety and wellbeing, combining clinical expertise with a personalized approach." },
  { num: "08", title: "Premium patient suites.", body: "Experience world-class healthcare in the comfort of our premium patient suites — spacious interiors, refined amenities and a calming ambience." },
];

function WhyESMI() {
  const [hov, setHov] = useState(null);

  return (
    <section id="why" className="section section-dark why-section">
      <div className="wrap">
        <div className="why-head-grid">
          <FadeIn dir="left">
            <Tag dark>Why ESMI</Tag>
            <h2 className="section-title light">
              Why people <em>choose ESMI.</em>
            </h2>
            <p className="section-copy light">
              We do things differently — because we believe better outcomes start with better thinking.
            </p>
          </FadeIn>
          <FadeIn delay={100} dir="right">
            <ImagePanel src={premiumSuiteImg} alt="Premium patient suite and hospital environment" label="Premium patient experience" />
          </FadeIn>
        </div>

        <div className="why-grid">
          {WHY.map((item, i) => (
            <FadeIn key={item.num} delay={i * 40}>
              <article onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} className={hov === i ? "why-card is-hovered" : "why-card"}>
                <span>{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TEAM ─────────────────────────────────────────────────────────────────
const TEAM = {
  lead: [
    {
      name: "Dr. Akshay Dhanda",
      image: drAkshayImage,
      role: "Consultant Orthopaedician & Arthroscopy Surgeon",
      creds: "MS Ortho · DNB · MNAMS · Fellowships in Arthroscopy & Sports Medicine (India) and Upper Limb Arthroscopy (South Korea) · FIFA Diploma in Football Medicine · ISAKOS Member.",
      note: "1000+ individual ACL reconstructions · Team doctor, Bengaluru FC",
    },
    {
      name: "Dr. Barath Suresh",
      image: drBarathImage,
      role: "Consultant Orthopaedician & Arthroscopy Surgeon",
      creds: "MBBS · MS Orthopaedics · FIAS (ISAKOS Fellow in Arthroscopy & Sports Medicine)",
      note: "Managing Director, Excelcare Hospital · Asst. Medical Director, PESUIMSR Bengaluru & PESIMSR Kuppam",
    },
  ],
  specialist: [
    { name: "Dr. Shekar M.", role: "Consultant Foot & Ankle and Orthopaedic Surgeon", creds: "MBBS · D'Ortho · DNB Ortho · MIPD (Edinburgh) · Fellow Foot & Ankle, Glasgow" },
    { name: "Dr. Sathya Vamsi", role: "Consultant Hand, Upper Limb & Microvascular Surgeon", creds: "MBBS · MS Ortho · FESSH · Microsurgery fellowships — CMC Vellore, Institut Kaplan, NUH Singapore" },
    { name: "Kavana Acharya", role: "Sports Scientist & Physio", creds: "BPT · M.Sc Exercise & Sports Science — return-to-sport, biomechanics, performance." },
    { name: "Prajna Poonacha", role: "Sports & Musculoskeletal Physiotherapy", creds: "BPT · MPT · COMT · CFDN · IASTM · Dip. MCP — manual therapy, dry needling, sports rehab." },
  ],
};

function Team() {
  const [activeDoc, setActiveDoc] = useState(0);

  return (
    <section id="team" className="section section-light team-section">
      <div className="wrap">
        <FadeIn style={{ marginBottom: 52 }}>
          <Tag>Your Team</Tag>
          <h2 className="section-title dark">
            The <em>team.</em>
          </h2>
          <p className="section-copy dark">
            Led by two consultants, supported by a specialist team on call. One coordinator handles everything in between.
          </p>
        </FadeIn>

        <div className="lead-grid">
          {TEAM.lead.map((doc, i) => (
            <FadeIn key={doc.name} delay={i * 80}>
              <article onMouseEnter={() => setActiveDoc(i)} className={activeDoc === i ? "lead-card is-active" : "lead-card"}>
                <div className="lead-card__image">
                  <img src={doc.image} alt={`${doc.name}, ${doc.role}`} />
                  <div className="lead-card__image-overlay" />
                  <span className="lead-card__image-label">ESMI Lead Surgeon</span>
                </div>

                <div className="lead-card__content">
                  <span className="lead-pill">Lead Surgeon</span>
                  <h3>{doc.name}</h3>
                  <p className="lead-role">{doc.role}</p>
                  <p className="lead-creds">{doc.creds}</p>
                  <div className="lead-note">
                    <span className="lead-note__line" />
                    <p>{doc.note}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={120}>
          <div className="specialist-head">
            <h3>Specialist Team on Call</h3>
            <ImagePanel src={physioImg} alt="Sports physiotherapy and assessment at ESMI" label="Biomechanics · performance · rehab" />
          </div>
          <div className="spec-grid">
            {TEAM.specialist.map((doc) => (
              <div key={doc.name} className="spec-card gloss-light-card">
                <div className="spec-avatar">{doc.name.split(" ").pop()[0]}</div>
                <h4>{doc.name}</h4>
                <p className="spec-role">{doc.role}</p>
                <p className="spec-creds">{doc.creds}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── APPOINTMENT / CTA ────────────────────────────────────────────────────
function Appointment() {
  return (
    <section id="appointment" className="section appointment-section">
      <div className="clinical-grid" aria-hidden="true" />
      <div className="wrap">
        <div className="appt-grid">
          <FadeIn dir="left">
            <Tag dark>Request an Appointment</Tag>
            <h2 className="section-title light">
              No call centres.
              <br />
              <em>A conversation.</em>
            </h2>
            <p className="section-copy light">
              One person handles everything — scheduling, investigations, insurance, follow-up. Mon–Sat by appointment and walk-ins. Cashless at major TPAs.
            </p>
            <GlassCard className="phone-card">
              <span>WhatsApp Co-ordinator</span>
              <a href="tel:+916362496493">+91 63624 96493</a>
            </GlassCard>
            <a className="btn btn-whatsapp" href="https://wa.me/916362496493?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20ESMI.">
              <IcoWhatsApp size={20} /> Chat on WhatsApp
            </a>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}



// ─── ROOT ─────────────────────────────────────────────────────────────────
export default function ESMIPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&display=swap" rel="stylesheet" />

      <main className="esmi-page">
        <QuickAccessDock />
        <Hero />
        <AssociatedDoctors />
        <LaunchHighlights />
        <SportsMedicinePartner />
        <Services />
        <Conditions />
        <Pathway />
        <WhyESMI />
        <Appointment />
        <ContactFooter />
      </main>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        button, a { -webkit-tap-highlight-color: transparent; }
        button { font-family: ${C.fB}; }
        .esmi-page {
          width: 100%;
          overflow-x: hidden;
          background: ${C.tealDeep};
          font-family: ${C.fB};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .wrap { width: min(1220px, calc(100% - 40px)); margin: 0 auto; position: relative; z-index: 2; }
        .section { position: relative; padding: 72px 0; overflow: hidden; scroll-margin-top: 30px; }
        .section-dark { background: ${C.tealDeep}; }
        .section-deep { background: linear-gradient(135deg, #044A4B 0%, ${C.tealDeep} 100%); }
        .section-light { background: ${C.offWhite}; }
        .section-title { margin: 0; font-family: ${C.fD}; font-size: clamp(32px, 4vw, 58px); line-height: 1.04; letter-spacing: -0.035em; font-weight: 400; }
        .section-title.light { color: ${C.white}; }
        .section-title.dark { color: ${C.tealDeep}; }
        .section-title em { color: ${C.goldPale}; font-style: italic; }
        .section-title.dark em { color: ${C.teal}; }
        .section-copy { font-size: 16px; line-height: 1.82; margin-top: 12px; max-width: 580px; }
        .section-copy.light { color: rgba(255,255,255,.74); }
        .section-copy.dark { color: ${C.bodyMid}; margin-bottom: 28px; }
        .section-copy.center { margin-left: auto; margin-right: auto; }
        .tag {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 6px 14px; border-radius: 999px; margin-bottom: 14px;
          background: ${C.goldFaint}; border: 1px solid rgba(215,181,109,.28);
          color: ${C.gold}; font-size: 11px; font-weight: 900; letter-spacing: .11em; text-transform: uppercase;
        }
        .tag.tag-dark { background: rgba(255,255,255,.10); border-color: rgba(255,255,255,.18); color: ${C.goldPale}; }
        .tag span { width: 5px; height: 5px; border-radius: 50%; background: ${C.gold}; flex-shrink: 0; }
        .tag.tag-dark span { background: ${C.goldPale}; }
        .glass-card { position: relative; overflow: hidden; border-radius: 32px; backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
        .glass-card::before, .gloss-light-card::before, .service-card::before, .why-card::before, .lead-card::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(125deg, rgba(255,255,255,.26), transparent 28%, transparent 66%, rgba(255,255,255,.08));
          opacity: .62;
        }
        .glass-dark { background: rgba(255,255,255,.075); border: 1px solid rgba(255,255,255,.14); box-shadow: 0 30px 80px rgba(0,0,0,.24); }
        .glass-light, .gloss-light-card { position: relative; overflow: hidden; background: rgba(255,255,255,.94); border: 1px solid rgba(13,129,130,.14); box-shadow: 0 18px 46px rgba(13,129,130,.10); }
        .image-panel { position: relative; overflow: hidden; min-height: 230px; border-radius: 28px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.08); box-shadow: 0 26px 70px rgba(0,0,0,.22); }
        .image-panel img { width: 100%; height: 100%; min-height: inherit; object-fit: cover; display: block; transform: scale(1.02); transition: transform .7s ease, filter .7s ease; }
        .image-panel:hover img { transform: scale(1.075); filter: saturate(1.08) contrast(1.04); }
        .image-panel::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 45%, rgba(4,74,75,.68)); pointer-events: none; }
        .image-panel__shine { position: absolute; inset: -40% auto -40% -70%; width: 52%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.26), transparent); transform: rotate(16deg); transition: left .8s ease; z-index: 2; }
        .image-panel:hover .image-panel__shine { left: 120%; }
        .image-panel span { position: absolute; left: 18px; bottom: 18px; z-index: 3; padding: 7px 12px; border-radius: 999px; background: rgba(255,255,255,.16); border: 1px solid rgba(255,255,255,.28); color: #fff; font-size: 11px; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; backdrop-filter: blur(14px); }
        .clinical-grid { position: absolute; inset: 0; z-index: 0; background-image: linear-gradient(rgba(255,255,255,.038) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.038) 1px, transparent 1px); background-size: 52px 52px; mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 38%, transparent 100%); pointer-events: none; }
        .section-glow { position: absolute; width: 520px; height: 520px; border-radius: 50%; pointer-events: none; filter: blur(2px); }
        .section-glow-right { top: -210px; right: -120px; background: radial-gradient(circle, rgba(143,217,217,.18), transparent 68%); }


        /* ─── ESMI LAUNCH HIGHLIGHTS ───────────────────────────────── */
        .launch-highlights-section {
          position: relative;
          padding: 76px 0 82px;
          overflow: hidden;
          background:
            radial-gradient(circle at 90% 8%, rgba(215,181,109,.13), transparent 26%),
            linear-gradient(180deg, #F7FCFB 0%, #EEF8F7 100%);
        }

        .launch-highlights-section::before {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          right: -180px;
          bottom: -220px;
          border-radius: 50%;
          border: 1px solid rgba(13,129,130,.10);
          box-shadow:
            0 0 0 48px rgba(13,129,130,.025),
            0 0 0 96px rgba(13,129,130,.018);
          pointer-events: none;
        }

        .launch-highlights-head {
          display: grid;
          grid-template-columns: minmax(0,1fr) auto;
          gap: 40px;
          align-items: end;
          margin-bottom: 34px;
        }

        .launch-highlights-head > div:first-child {
          max-width: 720px;
        }

        .launch-highlights-badge {
          min-width: 290px;
          padding: 18px 20px;
          border: 1px solid rgba(215,181,109,.48);
          border-radius: 20px;
          background: rgba(255,249,236,.82);
          box-shadow: 0 14px 32px rgba(13,129,130,.07);
        }

        .launch-highlights-badge span,
        .launch-highlights-badge strong,
        .launch-highlights-badge small {
          display: block;
        }

        .launch-highlights-badge span {
          color: #A47B2F;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .13em;
        }

        .launch-highlights-badge strong {
          margin-top: 4px;
          color: ${C.tealDeep};
          font-family: ${C.fD};
          font-size: 24px;
          font-weight: 400;
        }

        .launch-highlights-badge small {
          margin-top: 3px;
          color: ${C.bodyMid};
          font-size: 12px;
        }

        .launch-gallery {
          display: grid;
          grid-template-columns: minmax(0,1.65fr) minmax(280px,.65fr);
          gap: 14px;
          min-height: 560px;
        }

        .launch-gallery__featured {
          position: relative;
          min-height: 560px;
          padding: 0;
          overflow: hidden;
          border: 0;
          border-radius: 30px;
          background: ${C.tealDeep};
          cursor: pointer;
          box-shadow: 0 28px 70px rgba(13,129,130,.18);
        }

        .launch-gallery__featured img {
          width: 100%;
          height: 100%;
          min-height: 560px;
          display: block;
          object-fit: cover;
          transition: transform .65s ease, filter .65s ease;
        }

        .launch-gallery__featured:hover img {
          transform: scale(1.025);
          filter: saturate(1.06) contrast(1.02);
        }

        .launch-gallery__featured-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, transparent 45%, rgba(4,74,75,.82) 100%);
          pointer-events: none;
        }

        .launch-gallery__featured-copy {
          position: absolute;
          left: 26px;
          right: 26px;
          bottom: 24px;
          color: #fff;
          text-align: left;
        }

        .launch-gallery__featured-copy span,
        .launch-gallery__featured-copy strong,
        .launch-gallery__featured-copy small {
          display: block;
        }

        .launch-gallery__featured-copy span {
          color: ${C.goldPale};
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .14em;
        }

        .launch-gallery__featured-copy strong {
          margin-top: 6px;
          font-family: ${C.fD};
          font-size: clamp(24px,3vw,38px);
          font-weight: 400;
          line-height: 1.04;
        }

        .launch-gallery__featured-copy small {
          margin-top: 8px;
          color: rgba(255,255,255,.72);
          font-size: 11px;
        }

        .launch-gallery__thumbs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: repeat(3, 1fr);
          gap: 10px;
        }

        .launch-thumb {
          position: relative;
          min-height: 0;
          padding: 0;
          overflow: hidden;
          border: 2px solid transparent;
          border-radius: 18px;
          background: rgba(13,129,130,.08);
          cursor: pointer;
          opacity: .72;
          transition:
            transform .25s ease,
            opacity .25s ease,
            border-color .25s ease,
            box-shadow .25s ease;
        }

        .launch-thumb:hover,
        .launch-thumb.is-active {
          opacity: 1;
          transform: translateY(-2px);
          border-color: ${C.gold};
          box-shadow: 0 12px 28px rgba(13,129,130,.13);
        }

        .launch-thumb img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .launch-highlights-mobile-note {
          display: none;
          margin-top: 12px;
          color: ${C.bodyMid};
          font-size: 11px;
          text-align: center;
        }

        @media (max-width: 900px) {
          .launch-highlights-head {
            grid-template-columns: 1fr;
            align-items: start;
          }

          .launch-highlights-badge {
            min-width: 0;
            max-width: 380px;
          }

          .launch-gallery {
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .launch-gallery__featured,
          .launch-gallery__featured img {
            min-height: 460px;
          }

          .launch-gallery__thumbs {
            grid-template-columns: repeat(6, minmax(110px,1fr));
            grid-template-rows: 100px;
            overflow-x: auto;
            padding: 2px 0 8px;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
          }

          .launch-gallery__thumbs::-webkit-scrollbar {
            display: none;
          }

          .launch-thumb {
            min-width: 110px;
            scroll-snap-align: start;
          }
        }

        @media (max-width: 600px) {
          .launch-highlights-section {
            padding: 58px 0 64px;
          }

          .launch-highlights-head {
            gap: 22px;
            margin-bottom: 22px;
          }

          .launch-highlights-badge {
            width: 100%;
            padding: 15px 16px;
            border-radius: 16px;
          }

          .launch-highlights-badge strong {
            font-size: 21px;
          }

          .launch-gallery__featured {
            min-height: 390px;
            border-radius: 22px;
          }

          .launch-gallery__featured img {
            min-height: 390px;
          }

          .launch-gallery__featured-copy {
            left: 18px;
            right: 18px;
            bottom: 18px;
          }

          .launch-gallery__featured-copy strong {
            font-size: 26px;
          }

          .launch-gallery__thumbs {
            grid-template-columns: repeat(6, 88px);
            grid-template-rows: 78px;
            gap: 8px;
          }

          .launch-thumb {
            min-width: 88px;
            border-radius: 14px;
          }

          .launch-highlights-mobile-note {
            display: block;
          }
        }

        .quick-dock { position: fixed; top: 50%; right: 18px; transform: translateY(-50%); z-index: 120; display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 26px; background: rgba(4,74,75,.68); border: 1px solid rgba(255,255,255,.14); box-shadow: 0 24px 70px rgba(0,0,0,.24); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px); }
        .quick-dock__title { color: ${C.goldPale}; font-size: 9px; font-weight: 900; letter-spacing: .13em; text-transform: uppercase; text-align: center; margin-bottom: 3px; }
        .quick-dock__item { width: 46px; height: 46px; position: relative; display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,.12); border-radius: 18px; color: rgba(255,255,255,.7); background: rgba(255,255,255,.08); cursor: pointer; transition: transform .24s ease, background .24s ease, color .24s ease, border-color .24s ease, box-shadow .24s ease; }
        .quick-dock__item:hover, .quick-dock__item.is-active { transform: translateX(-4px); color: ${C.white}; background: linear-gradient(135deg, ${C.tealMid}, ${C.teal}); border-color: rgba(255,255,255,.26); box-shadow: 0 12px 28px rgba(0,0,0,.24); }
        .quick-dock__num { font-family: ${C.fD}; font-size: 18px; color: ${C.goldPale}; }
        .quick-dock__label { position: absolute; right: calc(100% + 10px); top: 50%; transform: translateY(-50%) translateX(6px); white-space: nowrap; opacity: 0; pointer-events: none; padding: 8px 11px; border-radius: 999px; background: rgba(4,74,75,.92); color: #fff; font-size: 12px; font-weight: 800; box-shadow: 0 10px 26px rgba(0,0,0,.22); transition: opacity .22s ease, transform .22s ease; }
        .quick-dock__item:hover .quick-dock__label { opacity: 1; transform: translateY(-50%) translateX(0); }


        .hero-section {
  position: relative;
  min-height: 82svh;
  display: flex;
  align-items: flex-start;
  overflow: hidden;
  background:
    radial-gradient(
      circle at 78% 18%,
      rgba(255, 255, 255, 0.13),
      transparent 28%
    ),
    radial-gradient(
      circle at 12% 82%,
      rgba(232, 212, 154, 0.13),
      transparent 28%
    ),
    linear-gradient(
      135deg,
      ${C.teal} 0%,
      ${C.teal} 48%,
      #086B6C 100%
    );
}
        .hero-section::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(90deg, rgba(255,255,255,.045) 0 1px, transparent 1px 100%),
            linear-gradient(180deg, rgba(255,255,255,.035) 0 1px, transparent 1px 100%);
          background-size: 96px 96px;
          mask-image: linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.18) 72%, transparent 100%);
          animation: gridDrift 18s linear infinite;
        }
        .hero-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(2px);
          animation: floatOrb 8s ease-in-out infinite alternate;
        }
        .hero-orb-a {
          width: 520px;
          height: 520px;
          right: -140px;
          top: 3%;
          background: radial-gradient(circle, rgba(143,217,217,.25), transparent 64%);
        }
        .hero-orb-b {
          width: 360px;
          height: 360px;
          left: -90px;
          bottom: -80px;
          background: radial-gradient(circle, rgba(215,181,109,.16), transparent 62%);
          animation-delay: -2s;
        }
        .hero-wrap {
          padding: 22px 0 54px;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          gap: 56px;
          align-items: start;
        }
        .hero-grid > div:first-child {
          padding-top: 18px;
        }
.hero-title {
  margin: 0 0 18px;
  color: ${C.white};
  font-family: ${C.fD};
  font-size: clamp(48px, 5.8vw, 74px);
  line-height: 1.02;
  letter-spacing: -.035em;
  font-weight: 400;
}
        .hero-title em { color: ${C.goldPale}; font-style: italic; }
        .hero-copy { color: rgba(255,255,255,.82); font-size: 17px; line-height: 1.82; margin-bottom: 34px; max-width: 520px; }
        .hero-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 36px; }
        .hero-pills span {
          padding: 7px 14px;
          border-radius: 999px;
          background: rgba(255,255,255,.09);
          border: 1px solid rgba(255,255,255,.16);
          color: rgba(255,255,255,.88);
          font-size: 12.5px;
          font-weight: 700;
          box-shadow: 0 0 0 rgba(233,216,168,0);
          animation: softPillGlow 3.6s ease-in-out infinite;
        }
        .hero-pills span:nth-child(2) { animation-delay: .35s; }
        .hero-pills span:nth-child(3) { animation-delay: .7s; }
        .hero-pills span:nth-child(4) { animation-delay: 1.05s; }
        .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 28px; border-radius: 999px; font-size: 14px; font-weight: 900; text-decoration: none; border: 0; cursor: pointer; transition: transform .24s ease, box-shadow .24s ease, background .24s ease; }
        .btn:hover { transform: translateY(-3px); }
        .btn-whatsapp { background: #25D366; color: #fff; box-shadow: 0 16px 40px rgba(37,211,102,.26); }
        .btn-whatsapp:hover { box-shadow: 0 22px 50px rgba(37,211,102,.34); }
        .btn-ghost { background: rgba(255,255,255,.10); border: 1px solid rgba(255,255,255,.20); color: ${C.white}; }
        .hero-visual-shell {
          display: grid;
          gap: 18px;
          margin-top: 0;
          animation: heroFloat 6.8s ease-in-out infinite;
        }
        .hero-image {
          min-height: 330px;
          box-shadow: 0 30px 80px rgba(0,0,0,.28), 0 0 0 1px rgba(255,255,255,.08) inset;
        }
        .hero-image::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: radial-gradient(circle at 28% 18%, rgba(255,255,255,.18), transparent 28%);
          mix-blend-mode: screen;
          animation: imageGlowMove 5.6s ease-in-out infinite alternate;
        }
        .tilt-card { transition: transform .35s ease; transform-style: preserve-3d; }
        .tilt-card:hover { transform: perspective(1100px) rotateX(2deg) rotateY(-3deg) translateY(-4px); }
        .hero-stats-panel {
          padding: 24px;
          animation: statsLift 7.2s ease-in-out infinite;
        }
        .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 18px; }
        .stat-card {
          padding: 20px 17px;
          border-radius: 22px;
          background: rgba(255,255,255,.09);
          border: 1px solid rgba(255,255,255,.13);
          transition: transform .25s ease, background .25s ease, border-color .25s ease;
          animation: statBreath 4.8s ease-in-out infinite;
        }
        .stat-card:nth-child(2) { animation-delay: .4s; }
        .stat-card:nth-child(3) { animation-delay: .8s; }
        .stat-card:nth-child(4) { animation-delay: 1.2s; }
        .stat-card:hover { transform: translateY(-4px); background: rgba(255,255,255,.13); border-color: rgba(233,216,168,.32); }
        .stat-card strong { display: block; font-family: ${C.fD}; font-size: 38px; color: ${C.goldPale}; font-weight: 400; line-height: 1; }
        .stat-card span { display: block; color: rgba(255,255,255,.7); font-size: 12px; line-height: 1.5; margin-top: 8px; font-weight: 600; }
        .recovery-quote { display: flex; gap: 16px; align-items: center; padding: 19px 20px; border-radius: 20px; background: linear-gradient(135deg, ${C.tealMid}, ${C.teal}); border: 1px solid rgba(255,255,255,.14); position: relative; overflow: hidden; }
        .recovery-quote::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.14), transparent); transform: translateX(-110%); animation: quoteSweep 4.8s ease-in-out infinite; }
        .recovery-quote p { margin: 0; color: rgba(255,255,255,.92); font-size: 14px; line-height: 1.7; font-style: italic; position: relative; z-index: 2; }
        .recovery-quote span { display: block; color: ${C.goldPale}; font-size: 11px; font-weight: 900; margin-top: 7px; letter-spacing: .09em; text-transform: uppercase; position: relative; z-index: 2; }
        .recovery-quote svg { position: relative; z-index: 2; animation: pulseLine 2.4s ease-in-out infinite; }
        .whatsapp-float { position: fixed; right: 24px; bottom: 24px; z-index: 200; width: 56px; height: 56px; border-radius: 50%; background: #25D366; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 28px rgba(37,211,102,.4); text-decoration: none; animation: breathe 2.5s ease-in-out infinite; }

        .services-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .service-card { position: relative; overflow: hidden; min-height: 100%; border-radius: 30px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.10); box-shadow: 0 12px 32px rgba(0,0,0,.14); transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease, background .28s ease; }
        .service-card.is-hovered, .service-card:hover { transform: translateY(-8px); background: linear-gradient(145deg, ${C.tealDark}, ${C.teal}); border-color: rgba(255,255,255,.20); box-shadow: 0 28px 70px rgba(0,0,0,.30); }
        .service-card .image-panel { border-radius: 30px 30px 0 0; min-height: 210px; box-shadow: none; border: 0; }
        .service-card__body { position: relative; z-index: 2; padding: 28px; }
        .service-card__top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 18px; }
        .service-card__num { font-family: ${C.fD}; font-size: 40px; color: rgba(255,255,255,.12); font-weight: 400; line-height: 1; }
        .service-card__tag { padding: 5px 11px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid; font-size: 10px; font-weight: 900; letter-spacing: .1em; }
        .service-card h3 { margin: 0 0 8px; font-family: ${C.fD}; font-size: 24px; color: ${C.white}; font-weight: 400; line-height: 1.18; }
        .service-card__sub { margin: 0 0 12px; color: ${C.goldPale}; font-size: 13px; font-weight: 700; font-style: italic; }
        .service-card__copy { margin: 0; color: rgba(255,255,255,.74); font-size: 14px; line-height: 1.76; }

        .pathway-layout { display: grid; grid-template-columns: .36fr .64fr; gap: 28px; align-items: stretch; }
        .pathway-tabs { display: grid; gap: 12px; position: sticky; top: 22px; }
        .pathway-tab { display: flex; align-items: center; gap: 13px; padding: 18px 20px; border-radius: 20px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.07); color: rgba(255,255,255,.68); font-size: 14px; font-weight: 900; cursor: pointer; transition: all .25s ease; }
        .pathway-tab span { font-family: ${C.fD}; color: ${C.goldPale}; font-size: 22px; font-weight: 400; }
        .pathway-tab:hover, .pathway-tab.is-active { transform: translateX(5px); background: linear-gradient(135deg, ${C.tealMid}, ${C.teal}); color: #fff; box-shadow: 0 12px 30px rgba(13,129,130,.3); }
        .pathway-card { display: grid; grid-template-columns: .36fr .64fr; gap: 28px; align-items: center; padding: 34px; min-height: 390px; }
        .pathway-card__visual { display: flex; justify-content: center; }
        .pathway-ring { width: 210px; height: 210px; position: relative; border-radius: 50%; display: flex; flex-direction: column; justify-content: center; align-items: center; border: 1px solid rgba(255,255,255,.14); background: radial-gradient(circle, rgba(143,217,217,.18), rgba(255,255,255,.06) 60%, rgba(255,255,255,.03)); box-shadow: inset 0 0 50px rgba(255,255,255,.05); }
        .pathway-ring::before { content: ""; position: absolute; inset: -10px; border-radius: inherit; border: 1px dashed rgba(233,216,168,.45); animation: spin 18s linear infinite; }
        .pathway-ring span { font-family: ${C.fD}; color: rgba(255,255,255,.18); font-size: 66px; line-height: 1; }
        .pathway-card h3 { margin: 0 0 8px; font-family: ${C.fD}; font-size: clamp(30px, 3vw, 46px); font-weight: 400; }
        .pathway-sub { margin: 0 0 16px; color: ${C.goldPale}; font-size: 13px; font-style: italic; font-weight: 700; }
        .pathway-body { margin: 0 0 20px; color: rgba(255,255,255,.78); font-size: 14.5px; line-height: 1.78; }
        .pathway-items { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .pathway-item { display: flex; align-items: center; gap: 10px; padding: 16px 18px; border-radius: 16px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); transition: transform .24s ease, background .24s ease; }
        .pathway-item:hover { transform: translateY(-3px); background: rgba(255,255,255,.1); }
        .pathway-item span { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
        .pathway-item strong { color: rgba(255,255,255,.88); font-size: 13.5px; font-weight: 700; }

        .conditions-toggle {
          min-width: 230px;
          min-height: 50px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin: 0 0 26px;
          padding: 12px 20px;
          border: 0;
          border-radius: 999px;
          background: ${C.teal};
          color: ${C.white};
          box-shadow: 0 14px 32px rgba(13,129,130,.22);
          cursor: pointer;
          font-size: 13px;
          font-weight: 900;
          transition: transform .22s ease, box-shadow .22s ease, background .22s ease;
        }
        .conditions-toggle:hover {
          transform: translateY(-2px);
          background: ${C.teal};
          box-shadow: 0 18px 38px rgba(13,129,130,.28);
        }
        .conditions-toggle.is-open { background: ${C.teal}; }
        .conditions-panel[hidden] { display: none !important; }
        .conditions-panel.is-open { display: block; animation: conditionsReveal .34s ease both; }
        @keyframes conditionsReveal {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .cond-grid { display: grid; grid-template-columns: .4fr .6fr; gap: 24px; align-items: start; }
        .joint-selector { display: flex; flex-direction: column; gap: 8px; }
        .joint-btn { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-radius: 18px; text-align: left; background: #fff; color: ${C.tealDeep}; box-shadow: 0 4px 14px rgba(13,129,130,.07); font-size: 15px; font-weight: 900; border: 1px solid ${C.border}; cursor: pointer; transition: all .22s ease; }
        .joint-btn span { display: inline-flex; align-items: center; gap: 10px; }
        .joint-btn:hover, .joint-btn.is-active { transform: translateX(5px); background: ${C.teal}; color: #fff; box-shadow: 0 14px 36px rgba(13,129,130,.2); border-color: transparent; }
        .condition-card { border-radius: 28px; padding: 32px 30px; }
        .condition-card__head { display: flex; justify-content: space-between; align-items: flex-start; gap: 18px; margin-bottom: 22px; }
        .condition-card__head span { display: block; color: ${C.gold}; font-size: 10.5px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; margin-bottom: 6px; }
        .condition-card h3 { margin: 0; font-family: ${C.fD}; font-size: 32px; color: ${C.tealDeep}; font-weight: 400; }
        .condition-card__badge { width: 54px; height: 54px; border-radius: 18px; display: flex; align-items: center; justify-content: center; color: ${C.gold}; font-family: ${C.fD}; font-size: 26px; background: ${C.goldFaint}; border: 1px solid rgba(215,181,109,.22); }
        .condition-list { display: flex; flex-direction: column; gap: 10px; }
        .condition-item { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 15px; background: ${C.tealFaint}; border: 1px solid ${C.border}; transform: translateY(0); transition: transform .24s ease, background .24s ease; }
        .condition-item:hover { transform: translateX(5px); background: rgba(143,217,217,.15); }
        .condition-item span { width: 8px; height: 8px; border-radius: 50%; background: ${C.teal}; flex-shrink: 0; box-shadow: 0 0 0 6px rgba(13,129,130,.08); }
        .condition-item strong { color: ${C.bodyDark}; font-size: 14.5px; font-weight: 700; }

        .why-section { background: linear-gradient(135deg, ${C.tealDeep} 0%, #044A4B 100%); }
        .why-head-grid { display: grid; grid-template-columns: minmax(0, .62fr) minmax(300px, .38fr); gap: 28px; align-items: center; margin-bottom: 30px; }
        .why-head-grid .image-panel { min-height: 220px; max-height: 240px; }
        .why-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .why-card { position: relative; overflow: hidden; min-height: 100%; padding: 26px 22px; border-radius: 22px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.09); transition: transform .26s ease, background .26s ease, box-shadow .26s ease, border-color .26s ease; cursor: default; }
        .why-card:hover, .why-card.is-hovered { transform: translateY(-7px); background: linear-gradient(145deg, ${C.tealMid}, ${C.teal}); border-color: rgba(255,255,255,.2); box-shadow: 0 20px 56px rgba(0,0,0,.26); }
        .why-card > span { display: block; font-family: ${C.fD}; font-size: 28px; color: rgba(255,255,255,.12); font-weight: 400; line-height: 1; margin-bottom: 14px; }
        .why-card h3 { margin: 0 0 10px; color: ${C.white}; font-size: 15px; font-weight: 900; line-height: 1.35; }
        .why-card:hover h3, .why-card.is-hovered h3 { color: ${C.goldPale}; }
        .why-card p { margin: 0; color: rgba(255,255,255,.68); font-size: 13px; line-height: 1.72; }

        .team-section { background: ${C.offWhite}; }
        .team-section .section-copy.dark { margin-bottom: 26px; }
        .lead-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          margin-bottom: 28px;
        }

        .lead-card {
          position: relative;
          overflow: hidden;
          min-height: 420px;
          display: grid;
          grid-template-columns: minmax(180px, .42fr) minmax(0, .58fr);
          border-radius: 30px;
          background: #FFFFFF;
          border: 1px solid rgba(13,129,130,.14);
          box-shadow: 0 22px 56px rgba(13,129,130,.12);
          color: ${C.tealDeep};
          transition:
            transform .28s ease,
            box-shadow .28s ease,
            border-color .28s ease;
        }

        .lead-card::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          box-shadow: inset 0 0 0 1px rgba(255,255,255,.64);
        }

        .lead-card:hover,
        .lead-card.is-active {
          transform: translateY(-6px);
          border-color: rgba(13,129,130,.28);
          box-shadow: 0 30px 72px rgba(13,129,130,.18);
        }

        .lead-card__image {
          position: relative;
          min-height: 100%;
          overflow: hidden;
          background: linear-gradient(180deg, ${C.tealSoft}, rgba(13,129,130,.04));
        }

        .lead-card__image img {
          width: 100%;
          height: 100%;
          min-height: 420px;
          display: block;
          object-fit: cover;
          object-position: center top;
          transition: transform .55s ease, filter .55s ease;
        }

        .lead-card:hover .lead-card__image img,
        .lead-card.is-active .lead-card__image img {
          transform: scale(1.035);
          filter: saturate(1.03) contrast(1.02);
        }

        .lead-card__image-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, transparent 48%, rgba(4,74,75,.78) 100%),
            linear-gradient(90deg, transparent 72%, rgba(4,74,75,.08));
          pointer-events: none;
        }

        .lead-card__image-label {
          position: absolute;
          left: 18px;
          right: 18px;
          bottom: 18px;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 34px;
          padding: 8px 12px;
          border-radius: 999px;
          background: rgba(255,255,255,.16);
          border: 1px solid rgba(255,255,255,.28);
          color: #FFFFFF;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .11em;
          text-transform: uppercase;
          backdrop-filter: blur(14px);
        }

        .lead-card__content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 34px 30px;
          background:
            radial-gradient(circle at 100% 0%, rgba(13,129,130,.09), transparent 34%),
            #FFFFFF;
        }

        .lead-pill {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          min-height: 30px;
          padding: 6px 12px;
          margin-bottom: 16px;
          border-radius: 999px;
          background: ${C.goldFaint};
          border: 1px solid rgba(215,181,109,.30);
          color: ${C.gold};
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .11em;
          text-transform: uppercase;
        }

        .lead-card h3 {
          margin: 0 0 8px;
          color: ${C.tealDeep};
          font-family: ${C.fD};
          font-size: clamp(27px, 2.4vw, 36px);
          line-height: 1.08;
          font-weight: 400;
        }

        .lead-role {
          margin: 0 0 17px;
          color: ${C.teal};
          font-size: 13.5px;
          line-height: 1.55;
          font-weight: 800;
        }

        .lead-creds {
          margin: 0 0 22px;
          color: ${C.bodyMid};
          font-size: 12.5px;
          line-height: 1.75;
        }

        .lead-note {
          margin-top: auto;
          padding-top: 18px;
          border-top: 1px solid ${C.border};
          display: grid;
          grid-template-columns: 26px minmax(0, 1fr);
          gap: 12px;
          align-items: start;
        }

        .lead-note__line {
          width: 26px;
          height: 2px;
          margin-top: 9px;
          border-radius: 999px;
          background: ${C.gold};
        }

        .lead-note p {
          margin: 0;
          color: ${C.bodyDark};
          font-size: 12px;
          line-height: 1.65;
          font-style: italic;
          font-weight: 600;
        }
        .specialist-head { display: grid; grid-template-columns: minmax(260px, .42fr) minmax(360px, .58fr); gap: 20px; align-items: center; margin-bottom: 16px; }
        .specialist-head h3 { margin: 0; color: ${C.tealDeep}; font-family: ${C.fD}; font-size: 26px; font-weight: 400; align-self: center; }
        .specialist-head .image-panel { min-height: 170px; max-height: 190px; border-color: ${C.border}; box-shadow: 0 18px 46px rgba(13,129,130,.12); }
        .spec-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        .spec-card { border-radius: 22px; padding: 18px 16px; transition: transform .24s ease, box-shadow .24s ease; }
        .spec-card:hover { transform: translateY(-5px); box-shadow: 0 18px 42px rgba(13,129,130,.14); }
        .spec-avatar { width: 42px; height: 42px; border-radius: 50%; background: ${C.tealSoft}; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; border: 1px solid ${C.border}; color: ${C.teal}; font-size: 15px; font-weight: 900; font-family: ${C.fD}; }
        .spec-card h4 { margin: 0 0 5px; color: ${C.tealDeep}; font-size: 14px; font-weight: 900; }
        .spec-role { margin: 0 0 8px; color: ${C.teal}; font-size: 12px; font-weight: 700; }
        .spec-creds { margin: 0; color: ${C.bodyMid}; font-size: 12px; line-height: 1.6; }

        .appointment-section { background: linear-gradient(135deg, ${C.tealDark} 0%, ${C.teal} 100%); }

        /* Exact Excelcare teal across all primary page surfaces. */
        .esmi-page,
        .hero-section,
        .section-dark,
        .section-deep,
        .services-section,
        .pathway-section,
        .why-section,
        .appointment-section {
          background: #0D8182 !important;
        }
        .appt-grid { display: grid; grid-template-columns: minmax(0, 760px); justify-content: center; gap: 0; align-items: center; text-align: center; }
        .phone-card { max-width: 520px; padding: 18px 22px; margin: 24px auto; border-radius: 20px; text-align: left; }
        .phone-card span { display: block; color: ${C.goldPale}; font-size: 10.5px; font-weight: 900; letter-spacing: 1.1px; text-transform: uppercase; margin-bottom: 4px; }
        .phone-card a { display: block; color: ${C.white}; font-family: ${C.fD}; font-size: 30px; font-weight: 400; text-decoration: none; }
        .find-card { border-radius: 32px; padding: 36px 30px; }
        .find-card h3 { margin: 0 0 22px; font-family: ${C.fD}; font-size: 28px; color: ${C.tealDeep}; font-weight: 400; }
        .find-list { display: flex; flex-direction: column; gap: 14px; }
        .find-item { padding: 14px 16px; border-radius: 15px; background: ${C.tealFaint}; border: 1px solid ${C.border}; transition: transform .24s ease; }
        .find-item:hover { transform: translateX(5px); }
        .find-item span { display: block; color: ${C.teal}; font-size: 10.5px; font-weight: 900; letter-spacing: 1.1px; text-transform: uppercase; margin-bottom: 5px; }
        .find-item p { margin: 0; color: ${C.tealDeep}; font-size: 14px; line-height: 1.65; white-space: pre-line; font-weight: 700; }
        .map-link { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 20px; height: 46px; border-radius: 999px; background: ${C.teal}; color: ${C.white}; text-decoration: none; font-size: 13px; font-weight: 900; transition: transform .24s ease, box-shadow .24s ease; }
        .map-link:hover { transform: translateY(-3px); box-shadow: 0 14px 32px rgba(13,129,130,.22); }

               @keyframes floatOrb { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(-20px, 18px, 0) scale(1.05); } }
        @keyframes breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes heroFloat { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(0, -10px, 0); } }
        @keyframes statsLift { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(0, 6px, 0); } }
        @keyframes gridDrift { from { background-position: 0 0, 0 0; } to { background-position: 96px 96px, 96px 96px; } }
        @keyframes imageGlowMove { from { opacity: .45; transform: translate3d(-12px, -10px, 0); } to { opacity: .78; transform: translate3d(26px, 18px, 0); } }
        @keyframes statBreath { 0%, 100% { transform: translateY(0); border-color: rgba(255,255,255,.13); } 50% { transform: translateY(-3px); border-color: rgba(233,216,168,.24); } }
        @keyframes softPillGlow { 0%, 100% { box-shadow: 0 0 0 rgba(233,216,168,0); } 50% { box-shadow: 0 0 18px rgba(233,216,168,.12); } }
        @keyframes quoteSweep { 0%, 55% { transform: translateX(-110%); } 85%, 100% { transform: translateX(110%); } }
        @keyframes pulseLine { 0%, 100% { opacity: .72; transform: scaleX(1); } 50% { opacity: 1; transform: scaleX(1.08); } }

        @media (max-width: 1180px) {
          .quick-dock { right: 10px; }
          .wrap { width: min(1120px, calc(100% - 44px)); }
        }
        @media (max-width: 1100px) {
          .hero-grid, .appt-grid, .why-head-grid { grid-template-columns: 1fr !important; }
          .hero-wrap { padding: 16px 0 54px; }
          .hero-grid { gap: 26px; align-items: start; }
          .hero-grid > div:first-child { padding-top: 0; }
          .hero-visual-shell { margin-top: 0; }
          .why-head-grid { gap: 20px; align-items: start; }
          .why-head-grid .image-panel { min-height: 210px; max-height: 230px; }
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-image { min-height: 300px; }
        }
        @media (max-width: 920px) {
          .section { padding: 60px 0; }
          .quick-dock { display: none; }
          .whatsapp-float { bottom: 24px; }
          .pathway-layout, .pathway-card, .cond-grid, .specialist-head { grid-template-columns: 1fr !important; }
          .specialist-head { gap: 14px; margin-bottom: 14px; }
          .specialist-head .image-panel { min-height: 180px; max-height: 210px; }
          .pathway-tabs { position: static; grid-template-columns: repeat(2, 1fr); }
          .pathway-tab:hover, .pathway-tab.is-active, .joint-btn:hover, .joint-btn.is-active { transform: translateY(-3px); }
        }
        @media (max-width: 860px) {
          .services-cards, .lead-grid { grid-template-columns: 1fr !important; }
          .spec-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .section { padding: 58px 0; }
        }
        @media (max-width: 768px) {
          .whatsapp-float {
            right: 14px;
            bottom: calc(104px + env(safe-area-inset-bottom));
            width: 46px;
            height: 46px;
            z-index: 350;
            border: 2px solid rgba(255,255,255,.72);
            box-shadow:
              0 8px 22px rgba(37,211,102,.38),
              0 0 0 4px rgba(37,211,102,.12);
            animation: mobileWhatsappBreathe 3s ease-in-out infinite;
          }

          .whatsapp-float svg {
            width: 20px;
            height: 20px;
          }
        }

        @media (max-width: 1050px) and (min-width: 861px) {
          .lead-card {
            grid-template-columns: minmax(165px, .38fr) minmax(0, .62fr);
          }

          .lead-card__content {
            padding: 28px 24px;
          }

          .lead-card h3 {
            font-size: 29px;
          }
        }

        @media (max-width: 600px) {
          .wrap { width: min(100% - 28px, 1220px); }
          .conditions-toggle {
            width: 100%;
            min-width: 0;
            margin-bottom: 20px;
          }
          .conditions-section {
            padding-top: 44px;
            padding-bottom: 44px;
          }
          .conditions-section .section-copy.dark {
            margin-bottom: 20px;
          }
          .lead-card {
            grid-template-columns: 1fr;
            min-height: 0;
          }

          .lead-card__image {
            min-height: 320px;
          }

          .lead-card__image img {
            min-height: 320px;
            max-height: 360px;
          }

          .lead-card__content {
            padding: 27px 22px 25px;
          }

          .lead-card h3 {
            font-size: 30px;
          }

          .lead-card__image-label {
            left: 16px;
            right: auto;
            width: auto;
            padding-inline: 14px;
          }
          .hero-wrap { padding: 8px 0 46px; }
          .hero-title { font-size: clamp(44px, 15vw, 64px); }
          .hero-actions .btn { width: 100%; }
          .stats-grid, .pathway-items, .why-grid, .spec-grid, .pathway-tabs { grid-template-columns: 1fr !important; }
          .quick-dock { display: none; }

          .whatsapp-float {
            right: 12px;
            bottom: calc(100px + env(safe-area-inset-bottom));
            width: 44px;
            height: 44px;
          }

          .whatsapp-float svg {
            width: 19px;
            height: 19px;
          }
        }
        @keyframes mobileWhatsappBreathe {
          0%, 100% {
            transform: scale(1);
            box-shadow:
              0 8px 22px rgba(37,211,102,.34),
              0 0 0 4px rgba(37,211,102,.10);
          }
          50% {
            transform: scale(1.045);
            box-shadow:
              0 10px 26px rgba(37,211,102,.42),
              0 0 0 7px rgba(37,211,102,.08);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
        }

          @media (max-width: 768px) {
  .hero-grid > div:first-child {
    padding-top: 34px;
  }

  .hero-title {
    font-size: clamp(42px, 12vw, 58px);
    line-height: 0.98;
    letter-spacing: -0.035em;
    margin-top: 12px;
    margin-bottom: 18px;
  }

  .hero-copy {
    font-size: 15px;
    line-height: 1.72;
    margin-bottom: 26px;
  }

  .hero-wrap {
    padding-top: 18px;
  }

  .tag {
    font-size: 9.5px;
    line-height: 1.45;
    padding: 7px 13px;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: clamp(38px, 11.5vw, 50px);
    line-height: 1;
    margin-top: 14px;
  }

  .hero-grid > div:first-child {
    padding-top: 40px;
  }

  .hero-copy {
    font-size: 14.5px;
  }
}

/* FINAL MOBILE COMPACT MODE — minimize vertical scrolling. */
@media (max-width: 600px) {
  .section {
    padding-top: 34px !important;
    padding-bottom: 34px !important;
  }

  .wrap {
    width: calc(100% - 24px) !important;
  }

  .section-title {
    font-size: clamp(29px, 9vw, 38px) !important;
    line-height: 1.04 !important;
  }

  .section-copy {
    margin-top: 9px !important;
    margin-bottom: 18px !important;
    font-size: 13px !important;
    line-height: 1.55 !important;
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .tag {
    margin-bottom: 9px !important;
    padding: 5px 10px !important;
    font-size: 8.5px !important;
  }

  .hero-wrap {
    padding: 10px 0 30px !important;
  }

  .hero-grid {
    gap: 16px !important;
  }

  .hero-grid > div:first-child {
    padding-top: 18px !important;
  }

  .hero-title {
    margin: 8px 0 12px !important;
    font-size: clamp(36px, 11vw, 46px) !important;
    line-height: 1 !important;
  }

  .hero-copy {
    margin-bottom: 16px !important;
    font-size: 13.5px !important;
    line-height: 1.55 !important;
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .hero-pills {
    gap: 6px !important;
    margin-bottom: 18px !important;
  }

  .hero-pills span {
    padding: 6px 9px !important;
    font-size: 8.5px !important;
  }

  .hero-actions {
    gap: 8px !important;
  }

  .hero-actions .btn {
    min-height: 44px !important;
  }

  .hero-image {
    min-height: 205px !important;
    max-height: 220px !important;
  }

  .hero-stats-panel {
    padding: 12px !important;
  }

  .stats-grid,
  .services-cards,
  .why-grid,
  .lead-grid,
  .spec-grid,
  .pathway-tabs,
  .pathway-items {
    display: grid !important;
    grid-template-columns: none !important;
    grid-auto-flow: column;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    overscroll-behavior-inline: contain;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .stats-grid::-webkit-scrollbar,
  .services-cards::-webkit-scrollbar,
  .why-grid::-webkit-scrollbar,
  .lead-grid::-webkit-scrollbar,
  .spec-grid::-webkit-scrollbar,
  .pathway-tabs::-webkit-scrollbar,
  .pathway-items::-webkit-scrollbar {
    display: none;
  }

  .stats-grid {
    grid-auto-columns: 62%;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .services-cards,
  .why-grid {
    grid-auto-columns: 84%;
    gap: 12px !important;
  }

  .service-card,
  .why-card,
  .lead-card,
  .spec-card,
  .pathway-tab,
  .pathway-item,
  .stat-card {
    scroll-snap-align: start;
  }

  .service-card .image-panel {
    min-height: 145px !important;
    max-height: 155px !important;
  }

  .service-card__body {
    padding: 18px !important;
  }

  .service-card__top {
    margin-bottom: 9px !important;
  }

  .service-card__copy {
    font-size: 12.5px !important;
    line-height: 1.55 !important;
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .pathway-layout {
    gap: 14px !important;
  }

  .pathway-tabs {
    grid-auto-columns: 68%;
    gap: 8px !important;
  }

  .pathway-tab {
    min-height: 48px;
    padding: 11px 13px !important;
    border-radius: 14px !important;
    font-size: 11px !important;
  }

  .pathway-tab span {
    font-size: 17px !important;
  }

  .pathway-card {
    min-height: 0 !important;
    padding: 18px !important;
    gap: 10px !important;
  }

  .pathway-card__visual {
    display: none !important;
  }

  .pathway-card h3 {
    font-size: 27px !important;
  }

  .pathway-body {
    margin-bottom: 12px !important;
    font-size: 12.5px !important;
    line-height: 1.55 !important;
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .pathway-items {
    grid-auto-columns: 76%;
    gap: 8px !important;
  }

  .pathway-item {
    padding: 11px 12px !important;
  }

  .conditions-toggle {
    min-height: 46px !important;
  }

  .conditions-panel.is-open {
    max-height: 68vh;
    overflow-y: auto;
    padding-right: 3px;
  }

  .joint-selector {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 7px !important;
  }

  .joint-btn {
    min-width: 0;
    padding: 11px 10px !important;
    border-radius: 13px !important;
    font-size: 11px !important;
  }

  .joint-btn svg:last-child {
    display: none;
  }

  .condition-card {
    padding: 18px 15px !important;
    border-radius: 18px !important;
  }

  .condition-card h3 {
    font-size: 25px !important;
  }

  .condition-item {
    padding: 10px 12px !important;
  }

  .why-card {
    min-height: 205px !important;
    padding: 18px !important;
  }

  .why-card p {
    font-size: 12px !important;
    line-height: 1.55 !important;
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
  }

  .lead-grid {
    grid-auto-columns: 88%;
    gap: 12px !important;
    margin-bottom: 20px !important;
  }

  .lead-card {
    grid-template-columns: 108px minmax(0, 1fr) !important;
    min-height: 245px !important;
  }

  .lead-card__image,
  .lead-card__image img {
    min-height: 245px !important;
    height: 100% !important;
    max-height: none !important;
  }

  .lead-card__content {
    padding: 16px 14px !important;
  }

  .lead-card h3 {
    font-size: 22px !important;
  }

  .lead-creds {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .lead-note {
    display: none !important;
  }

  .specialist-head {
    display: block !important;
    margin-bottom: 10px !important;
  }

  .specialist-head .image-panel {
    display: none !important;
  }

  .specialist-head h3 {
    font-size: 22px !important;
  }

  .spec-grid {
    grid-auto-columns: 76%;
    gap: 10px !important;
  }

  .spec-card {
    min-height: 170px;
  }

  .spec-creds {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .pathway-section {
    padding-top: 38px !important;
    padding-bottom: 38px !important;
  }

  .pathway-section .wrap > div:first-child {
    margin-bottom: 22px !important;
  }

  .pathway-section .section-title {
    font-size: 34px !important;
    line-height: 1.02 !important;
  }

  .pathway-section .section-copy {
    margin-top: 8px !important;
    font-size: 13px !important;
    line-height: 1.55 !important;
  }

  .pathway-tabs {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    grid-auto-columns: unset !important;
    overflow: visible !important;
  }

  .pathway-tab {
    min-width: 0 !important;
    justify-content: center !important;
    gap: 5px !important;
    padding: 10px 5px !important;
    font-size: 10px !important;
    text-align: center !important;
  }

  .pathway-tab span {
    font-size: 14px !important;
  }

  .pathway-card {
    border-radius: 22px !important;
    padding: 16px !important;
  }

  .pathway-card__content h3 {
    margin-bottom: 4px !important;
    font-size: 24px !important;
  }

  .pathway-sub {
    margin-bottom: 8px !important;
    font-size: 12px !important;
  }

  .pathway-body {
    margin-bottom: 10px !important;
    -webkit-line-clamp: 2 !important;
  }

  .pathway-items {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    grid-auto-columns: unset !important;
    overflow: visible !important;
  }

  .pathway-item {
    min-width: 0 !important;
    padding: 9px 10px !important;
  }

  .pathway-item strong {
    font-size: 11px !important;
    line-height: 1.3 !important;
  }

  .appointment-section {
    padding-top: 42px !important;
    padding-bottom: 30px !important;
  }

  .appointment-section .section-title,
  .appointment-section .section-copy {
    margin-left: auto !important;
    margin-right: auto !important;
  }

  .appointment-section .btn-whatsapp {
    width: 100% !important;
    max-width: 360px !important;
  }
}

/* ── FINAL CLEAN OVERRIDES: associated doctors + compact pathway ── */
.associated-doctors-section {
  position: relative;
  padding: 54px 0;
  background: linear-gradient(180deg, #ffffff 0%, #f3fbfa 100%);
  overflow: hidden;
}
.associated-doctors-heading { text-align: center; margin-bottom: 28px; }
.associated-doctors-heading .section-title { max-width: 720px; margin: 0 auto; font-size: clamp(30px, 3.5vw, 46px); }
.associated-doctors-track { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.associated-doctor-card {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  min-height: 220px;
  overflow: hidden;
  border: 1px solid rgba(13,129,130,.16);
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 16px 42px rgba(13,129,130,.09);
}
.associated-doctor-card img { width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; }
.associated-doctor-copy { display: flex; flex-direction: column; justify-content: center; padding: 24px; }
.associated-doctor-copy > span { color: #D7B56D; font-size: 10px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; }
.associated-doctor-copy h3 { margin: 8px 0 7px; color: #0D8182; font-family: ${C.fD}; font-size: 28px; line-height: 1.05; font-weight: 400; }
.associated-doctor-copy p { margin: 0 0 18px; color: #557171; font-size: 13px; line-height: 1.5; }
.associated-doctor-actions { display: flex; flex-wrap: wrap; gap: 9px; }
.associated-doctor-copy a { align-self: flex-start; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 42px; padding: 0 18px; border-radius: 999px; color: #fff; text-decoration: none; font-size: 12px; font-weight: 900; text-align: center; }
.associated-doctor-copy .doctor-profile-action { background: #0D8182; }
.associated-doctor-copy .doctor-appointment-action { background: #D7B56D; }

.pathway-section { padding: 56px 0 !important; }
.pathway-section .wrap > div:first-child { margin-bottom: 26px !important; }
.pathway-layout { grid-template-columns: 1fr !important; gap: 14px !important; }
.pathway-tabs {
  position: static !important;
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  gap: 10px !important;
  overflow: visible !important;
}
.pathway-tab {
  min-width: 0 !important;
  min-height: 52px !important;
  justify-content: center !important;
  padding: 10px 12px !important;
  border-radius: 15px !important;
  text-align: center !important;
}
.pathway-card {
  display: block !important;
  min-height: 0 !important;
  padding: 24px !important;
  border-radius: 24px !important;
}
.pathway-card__visual { display: none !important; }
.pathway-card__content h3 { margin: 0 0 4px !important; font-size: 29px !important; }
.pathway-sub { margin: 0 0 8px !important; }
.pathway-body { margin: 0 0 14px !important; max-width: 760px; }
.pathway-items {
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  gap: 10px !important;
  overflow: visible !important;
}
.pathway-item { min-width: 0 !important; min-height: 48px !important; padding: 10px 12px !important; }

@media (max-width: 767px) {
  .associated-doctors-section { padding: 36px 0; }
  .associated-doctors-wrap { width: min(100% - 28px, 560px); }
  .associated-doctors-heading { text-align: left; margin-bottom: 18px; }
  .associated-doctors-heading .section-title { font-size: 29px; line-height: 1.06; }
  .associated-doctors-track {
    display: grid !important;
    grid-template-columns: none !important;
    grid-auto-flow: column !important;
    grid-auto-columns: 88% !important;
    gap: 12px !important;
    overflow-x: auto !important;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
  }
  .associated-doctors-track::-webkit-scrollbar { display: none; }
  .associated-doctor-card {
    grid-template-columns: 112px minmax(0, 1fr);
    min-height: 166px;
    border-radius: 20px;
    scroll-snap-align: start;
  }
  .associated-doctor-copy { padding: 15px; }
  .associated-doctor-copy h3 { font-size: 21px; }
  .associated-doctor-copy p { margin-bottom: 12px; font-size: 11px; line-height: 1.35; }
  .associated-doctor-actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .associated-doctor-copy a { width: 100%; min-height: 38px; padding: 0 12px; font-size: 10px; }

  .pathway-section { padding: 36px 0 !important; }
  .pathway-section .wrap { width: min(100% - 28px, 560px); }
  .pathway-section .wrap > div:first-child { margin-bottom: 18px !important; }
  .pathway-section .section-title { font-size: 31px !important; }
  .pathway-section .section-copy { font-size: 13px !important; line-height: 1.5 !important; }
  .pathway-tabs { gap: 7px !important; }
  .pathway-tab {
    min-height: 46px !important;
    gap: 4px !important;
    padding: 8px 4px !important;
    font-size: 9px !important;
    line-height: 1.15 !important;
  }
  .pathway-tab span { font-size: 12px !important; }
  .pathway-card { padding: 17px !important; border-radius: 20px !important; }
  .pathway-card__content h3 { font-size: 25px !important; }
  .pathway-sub { font-size: 12px !important; }
  .pathway-body {
    display: block !important;
    margin-bottom: 12px !important;
    font-size: 12.5px !important;
    line-height: 1.5 !important;
    overflow: visible !important;
  }
  .pathway-items { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
  .pathway-item { min-height: 46px !important; padding: 9px 10px !important; border-radius: 13px !important; }
  .pathway-item strong { font-size: 10.5px !important; line-height: 1.25 !important; }
}

@media (max-width: 380px) {
  .associated-doctors-track { grid-auto-columns: 94% !important; }
}

/* FINAL ESMI MOBILE CLEANUP */
@media (max-width: 767px) {
  .pathway-section { padding: 34px 0 38px !important; }
  .pathway-section .wrap { width: min(100% - 24px, 560px) !important; }
  .pathway-section .wrap > div:first-child { margin-bottom: 16px !important; }
  .pathway-section .tag { margin-bottom: 9px !important; }
  .pathway-section .section-title { font-size: 30px !important; line-height: 1.04 !important; }
  .pathway-section .section-copy { margin-top: 8px !important; font-size: 13px !important; line-height: 1.48 !important; }

  .pathway-layout { display: block !important; }
  .pathway-tabs {
    display: flex !important;
    gap: 8px !important;
    overflow-x: auto !important;
    padding: 0 0 8px !important;
    margin: 0 0 10px !important;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
    position: static !important;
  }
  .pathway-tabs::-webkit-scrollbar { display: none; }
  .pathway-tab {
    flex: 0 0 auto !important;
    width: auto !important;
    min-width: 104px !important;
    min-height: 44px !important;
    padding: 8px 10px !important;
    border-radius: 14px !important;
    justify-content: center !important;
    gap: 5px !important;
    font-size: 10px !important;
    white-space: nowrap !important;
    transform: none !important;
    scroll-snap-align: start;
  }
  .pathway-tab span { font-size: 12px !important; }

  .pathway-card {
    display: block !important;
    width: 100% !important;
    min-height: 0 !important;
    padding: 18px !important;
    border-radius: 20px !important;
    overflow: hidden !important;
  }
  .pathway-card__visual { display: none !important; }
  .pathway-card__content { width: 100% !important; min-width: 0 !important; }
  .pathway-card__content h3 { margin: 0 0 4px !important; font-size: 25px !important; line-height: 1.05 !important; }
  .pathway-sub { margin: 0 0 8px !important; font-size: 12px !important; line-height: 1.35 !important; }
  .pathway-body { margin: 0 0 13px !important; font-size: 12.5px !important; line-height: 1.48 !important; }
  .pathway-items {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    width: 100% !important;
    overflow: visible !important;
  }
  .pathway-item {
    display: flex !important;
    width: 100% !important;
    min-width: 0 !important;
    min-height: 50px !important;
    padding: 10px !important;
    border-radius: 13px !important;
    gap: 8px !important;
    overflow: hidden !important;
  }
  .pathway-item span { flex: 0 0 7px !important; width: 7px !important; height: 7px !important; }
  .pathway-item strong {
    min-width: 0 !important;
    font-size: 10.5px !important;
    line-height: 1.3 !important;
    overflow-wrap: anywhere !important;
    word-break: normal !important;
  }

  /* Doctors remain only in the compact section directly after Hero. */
  .team-section { display: none !important; }
}

@media (max-width: 360px) {
  .pathway-items { grid-template-columns: 1fr !important; }
  .pathway-item { min-height: 44px !important; }
}



/* FINAL PROFESSIONAL PATHWAY MOBILE OVERRIDE */
@media (max-width: 767px) {
  .pathway-section {
    padding: 32px 0 36px !important;
  }

  .pathway-section .wrap {
    width: min(100% - 28px, 560px) !important;
  }

  .pathway-section .wrap > div:first-child {
    margin-bottom: 16px !important;
  }

  .pathway-section .section-title {
    font-size: 29px !important;
    line-height: 1.04 !important;
  }

  .pathway-section .section-copy {
    max-width: 330px !important;
    margin-top: 7px !important;
    font-size: 13px !important;
    line-height: 1.45 !important;
  }

  .pathway-layout {
    display: block !important;
  }

  .pathway-tabs {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin: 0 0 10px !important;
    padding: 0 !important;
    overflow: visible !important;
  }

  .pathway-tab {
    width: 100% !important;
    min-width: 0 !important;
    min-height: 44px !important;
    padding: 8px 10px !important;
    border-radius: 13px !important;
    justify-content: flex-start !important;
    gap: 6px !important;
    font-size: 10px !important;
    line-height: 1.2 !important;
    white-space: normal !important;
    transform: none !important;
  }

  .pathway-tab span {
    flex: 0 0 auto !important;
    font-size: 12px !important;
  }

  .pathway-card {
    display: block !important;
    width: 100% !important;
    min-height: 0 !important;
    padding: 18px !important;
    border-radius: 20px !important;
    overflow: hidden !important;
  }

  .pathway-card__visual {
    display: none !important;
  }

  .pathway-card__content h3 {
    margin: 0 0 4px !important;
    font-size: 25px !important;
    line-height: 1.05 !important;
  }

  .pathway-sub {
    margin: 0 0 8px !important;
    font-size: 12px !important;
    line-height: 1.35 !important;
  }

  .pathway-body {
    margin: 0 0 12px !important;
    font-size: 12.5px !important;
    line-height: 1.48 !important;
  }

  .pathway-items {
    display: block !important;
    width: 100% !important;
    overflow: visible !important;
  }

  .pathway-item {
    display: flex !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
    min-height: 0 !important;
    padding: 10px 0 !important;
    gap: 9px !important;
    border: 0 !important;
    border-top: 1px solid rgba(255,255,255,.13) !important;
    border-radius: 0 !important;
    background: transparent !important;
    overflow: visible !important;
    transform: none !important;
  }

  .pathway-item:first-child {
    border-top: 0 !important;
  }

  .pathway-item span {
    display: block !important;
    flex: 0 0 7px !important;
    width: 7px !important;
    height: 7px !important;
    min-width: 7px !important;
    min-height: 7px !important;
    border-radius: 50% !important;
  }

  .pathway-item strong {
    display: block !important;
    min-width: 0 !important;
    color: rgba(255,255,255,.9) !important;
    font-size: 11.5px !important;
    line-height: 1.35 !important;
    overflow-wrap: normal !important;
    word-break: normal !important;
  }

  .whatsapp-float {
    display: none !important;
  }
}


        /* =========================================================
           ABSOLUTE FINAL READABILITY GUARDRAIL
           Increases all tiny ESMI text without changing large page
           and section headings.
           Desktop:
           body 18px / card titles 19px / support 16px /
           labels 14px / buttons 15.5px
           Mobile:
           body 17px / card titles 18px / support 15.5px /
           labels 13.5px / buttons 15px
           ========================================================= */

        .esmi-page {
          --esmi-body-size: 18px;
          --esmi-card-title-size: 19px;
          --esmi-support-size: 16px;
          --esmi-label-size: 14px;
          --esmi-button-size: 15.5px;
        }

        /* Main paragraph / description text */
        .esmi-page .section-copy,
        .esmi-page .hero-copy,
        .esmi-page .service-card__copy,
        .esmi-page .why-card p,
        .esmi-page .pathway-body,
        .esmi-page .lead-creds,
        .esmi-page .lead-note p,
        .esmi-page .spec-creds,
        .esmi-page .spec-role,
        .esmi-page .associated-doctor-copy p,
        .esmi-page .condition-item strong,
        .esmi-page .phone-card,
        .esmi-page .launch-highlights-mobile-note {
          font-size: var(--esmi-body-size) !important;
          line-height: 1.7 !important;
        }

        /* Card headings / important small headings */
        .esmi-page .service-card h3,
        .esmi-page .why-card h3,
        .esmi-page .pathway-card__content h3,
        .esmi-page .condition-card__head h3,
        .esmi-page .associated-doctor-copy h3,
        .esmi-page .spec-card h4,
        .esmi-page .specialist-head h3 {
          font-size: var(--esmi-card-title-size) !important;
          line-height: 1.35 !important;
        }

        /* Supporting text */
        .esmi-page .service-card__sub,
        .esmi-page .pathway-sub,
        .esmi-page .pathway-item strong,
        .esmi-page .lead-role,
        .esmi-page .associated-doctor-copy p,
        .esmi-page .stat-card span,
        .esmi-page .hero-pills span,
        .esmi-page .joint-btn,
        .esmi-page .condition-item strong {
          font-size: var(--esmi-support-size) !important;
          line-height: 1.5 !important;
        }

        /* Labels / badges / helper text */
        .esmi-page .tag,
        .esmi-page .image-panel > span,
        .esmi-page .service-card__num,
        .esmi-page .service-card__tag,
        .esmi-page .condition-card__head > div > span,
        .esmi-page .condition-card__badge,
        .esmi-page .lead-pill,
        .esmi-page .lead-card__image-label,
        .esmi-page .associated-doctor-copy > span,
        .esmi-page .launch-highlights-badge span,
        .esmi-page .launch-highlights-badge small,
        .esmi-page .launch-gallery__featured-copy span,
        .esmi-page .launch-gallery__featured-copy small,
        .esmi-page .quick-dock__num,
        .esmi-page .quick-dock__label,
        .esmi-page small {
          font-size: var(--esmi-label-size) !important;
          line-height: 1.4 !important;
        }

        /* Buttons / action links */
        .esmi-page .btn,
        .esmi-page button,
        .esmi-page .doctor-profile-action,
        .esmi-page .doctor-appointment-action,
        .esmi-page .conditions-toggle,
        .esmi-page .pathway-tab,
        .esmi-page .phone-card a {
          font-size: var(--esmi-button-size) !important;
          line-height: 1.35 !important;
        }

        /* Launch badge/name should stay visually prominent */
        .esmi-page .launch-highlights-badge strong {
          font-size: 24px !important;
        }

        /* Doctor names remain prominent */
        .esmi-page .lead-card__content h3 {
          font-size: clamp(26px, 2.6vw, 36px) !important;
        }

        /* Hero statistics value remains large */
        .esmi-page .stat-card strong {
          font-size: clamp(24px, 2.6vw, 34px) !important;
        }

        @media (max-width: 767px) {
          .esmi-page {
            --esmi-body-size: 17px;
            --esmi-card-title-size: 18px;
            --esmi-support-size: 15.5px;
            --esmi-label-size: 13.5px;
            --esmi-button-size: 15px;
          }

          /* Remove old tiny mobile text rules */
          .esmi-page .section-copy,
          .esmi-page .hero-copy,
          .esmi-page .service-card__copy,
          .esmi-page .why-card p,
          .esmi-page .pathway-body,
          .esmi-page .lead-creds,
          .esmi-page .lead-note p,
          .esmi-page .spec-creds,
          .esmi-page .spec-role,
          .esmi-page .associated-doctor-copy p,
          .esmi-page .launch-highlights-mobile-note {
            font-size: 17px !important;
            line-height: 1.68 !important;
          }

          .esmi-page .service-card h3,
          .esmi-page .why-card h3,
          .esmi-page .pathway-card__content h3,
          .esmi-page .condition-card__head h3,
          .esmi-page .associated-doctor-copy h3,
          .esmi-page .spec-card h4,
          .esmi-page .specialist-head h3 {
            font-size: 18px !important;
            line-height: 1.35 !important;
          }

          .esmi-page .service-card__sub,
          .esmi-page .pathway-sub,
          .esmi-page .pathway-item strong,
          .esmi-page .lead-role,
          .esmi-page .stat-card span,
          .esmi-page .hero-pills span,
          .esmi-page .joint-btn,
          .esmi-page .condition-item strong {
            font-size: 15.5px !important;
            line-height: 1.5 !important;
          }

          .esmi-page .tag,
          .esmi-page .image-panel > span,
          .esmi-page .service-card__num,
          .esmi-page .service-card__tag,
          .esmi-page .condition-card__head > div > span,
          .esmi-page .condition-card__badge,
          .esmi-page .lead-pill,
          .esmi-page .lead-card__image-label,
          .esmi-page .associated-doctor-copy > span,
          .esmi-page .launch-highlights-badge span,
          .esmi-page .launch-highlights-badge small,
          .esmi-page .launch-gallery__featured-copy span,
          .esmi-page .launch-gallery__featured-copy small,
          .esmi-page .quick-dock__num,
          .esmi-page .quick-dock__label,
          .esmi-page small {
            font-size: 13.5px !important;
            line-height: 1.4 !important;
          }

          .esmi-page .btn,
          .esmi-page button,
          .esmi-page .doctor-profile-action,
          .esmi-page .doctor-appointment-action,
          .esmi-page .conditions-toggle,
          .esmi-page .pathway-tab,
          .esmi-page .phone-card a {
            font-size: 15px !important;
            line-height: 1.35 !important;
          }

          /* Give larger text enough room instead of squeezing it */
          .esmi-page .pathway-tab {
            min-height: 52px !important;
            padding: 10px 12px !important;
          }

          .esmi-page .pathway-item {
            min-height: 48px !important;
            padding: 11px 0 !important;
          }

          .esmi-page .hero-pills span {
            min-height: 38px !important;
            display: inline-flex !important;
            align-items: center !important;
          }

          .esmi-page .joint-btn {
            min-height: 52px !important;
          }

          .esmi-page .conditions-toggle {
            min-height: 50px !important;
          }

          .esmi-page .associated-doctor-actions a {
            min-height: 48px !important;
          }
        }



        /* =========================================================
           PATHWAY MOBILE FIX — CLEAN 2x2 TABS + FULL-WIDTH CONTENT
           ========================================================= */
        @media (max-width: 767px) {
          .esmi-page .pathway-section .wrap {
            width: calc(100% - 24px) !important;
          }

          .esmi-page .pathway-section .pathway-layout {
            display: block !important;
          }

          .esmi-page .pathway-section .pathway-tabs {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 10px !important;
            width: 100% !important;
            margin: 0 0 14px !important;
          }

          .esmi-page .pathway-section .pathway-tab {
            width: 100% !important;
            min-width: 0 !important;
            min-height: 56px !important;
            padding: 10px 12px !important;
            border-radius: 14px !important;
            display: grid !important;
            grid-template-columns: auto minmax(0,1fr) !important;
            align-items: center !important;
            justify-content: start !important;
            gap: 8px !important;
            font-size: 15px !important;
            line-height: 1.2 !important;
            text-align: left !important;
            white-space: normal !important;
            overflow: hidden !important;
          }

          .esmi-page .pathway-section .pathway-tab > span {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            width: auto !important;
            min-width: 26px !important;
            font-size: 13.5px !important;
            line-height: 1 !important;
            white-space: nowrap !important;
          }

          .esmi-page .pathway-section .pathway-card {
            width: 100% !important;
            margin: 0 !important;
            border-radius: 22px !important;
          }

          .esmi-page .pathway-section .pathway-card__visual {
            display: none !important;
          }

          .esmi-page .pathway-section .pathway-card__content {
            width: 100% !important;
            padding: 22px 18px !important;
          }

          .esmi-page .pathway-section .pathway-card__content h3 {
            margin-bottom: 6px !important;
            font-size: 18px !important;
            line-height: 1.25 !important;
          }

          .esmi-page .pathway-section .pathway-sub {
            margin-bottom: 12px !important;
            font-size: 15.5px !important;
            line-height: 1.45 !important;
          }

          .esmi-page .pathway-section .pathway-body {
            margin-bottom: 16px !important;
            font-size: 17px !important;
            line-height: 1.62 !important;
          }

          .esmi-page .pathway-section .pathway-items {
            display: grid !important;
            gap: 0 !important;
          }

          .esmi-page .pathway-section .pathway-item {
            min-height: 48px !important;
            padding: 10px 0 !important;
            display: grid !important;
            grid-template-columns: 8px minmax(0,1fr) !important;
            align-items: center !important;
            gap: 10px !important;
            border-bottom: 1px solid rgba(255,255,255,.12) !important;
          }

          .esmi-page .pathway-section .pathway-item > span {
            width: 6px !important;
            height: 6px !important;
            border-radius: 50% !important;
          }

          .esmi-page .pathway-section .pathway-item strong {
            font-size: 15.5px !important;
            line-height: 1.45 !important;
            white-space: normal !important;
          }
        }

        @media (max-width: 390px) {
          .esmi-page .pathway-section .pathway-tabs {
            gap: 8px !important;
          }

          .esmi-page .pathway-section .pathway-tab {
            min-height: 54px !important;
            padding: 9px 10px !important;
            font-size: 14.5px !important;
          }

          .esmi-page .pathway-section .pathway-card__content {
            padding: 20px 16px !important;
          }
        }



        /* =========================================================
           ABSOLUTE FINAL PATHWAY RESPONSIVE FIX
           Prevents tabs and recovery points from squeezing/overlap.
           ========================================================= */
        @media (max-width: 900px) {
          .esmi-page .pathway-section {
            overflow: hidden !important;
          }

          .esmi-page .pathway-section .wrap {
            width: calc(100% - 28px) !important;
            max-width: none !important;
            margin-left: auto !important;
            margin-right: auto !important;
            padding: 0 !important;
            transform: none !important;
          }

          .esmi-page .pathway-section .wrap > div:first-child {
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 0 22px !important;
            padding: 0 !important;
            transform: none !important;
          }

          .esmi-page .pathway-section .section-title,
          .esmi-page .pathway-section .section-copy,
          .esmi-page .pathway-section .tag {
            margin-left: 0 !important;
            transform: none !important;
          }

          .esmi-page .pathway-section .section-title {
            font-size: clamp(30px, 8vw, 38px) !important;
            line-height: 1.06 !important;
          }

          .esmi-page .pathway-section .section-copy {
            max-width: 100% !important;
            font-size: 17px !important;
            line-height: 1.6 !important;
          }

          .esmi-page .pathway-section .pathway-layout {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          /* Tabs: always 2 x 2 on tablet/mobile */
          .esmi-page .pathway-section .pathway-tabs {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            grid-auto-flow: row !important;
            width: 100% !important;
            max-width: 100% !important;
            gap: 10px !important;
            margin: 0 0 14px !important;
            padding: 0 !important;
            overflow: visible !important;
          }

          .esmi-page .pathway-section .pathway-tab {
            display: grid !important;
            grid-template-columns: 28px minmax(0, 1fr) !important;
            align-items: center !important;
            justify-content: start !important;
            width: 100% !important;
            min-width: 0 !important;
            max-width: 100% !important;
            min-height: 58px !important;
            padding: 10px 12px !important;
            gap: 8px !important;
            border-radius: 14px !important;
            font-size: 15px !important;
            line-height: 1.2 !important;
            text-align: left !important;
            white-space: normal !important;
            overflow: hidden !important;
          }

          .esmi-page .pathway-section .pathway-tab > span {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            width: 28px !important;
            min-width: 28px !important;
            height: auto !important;
            font-size: 13.5px !important;
            line-height: 1 !important;
            white-space: nowrap !important;
          }

          /* Selected content card */
          .esmi-page .pathway-section .pathway-card {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            border-radius: 22px !important;
            overflow: hidden !important;
          }

          .esmi-page .pathway-section .pathway-card__visual {
            display: none !important;
          }

          .esmi-page .pathway-section .pathway-card__content {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            padding: 22px 18px !important;
            overflow: visible !important;
          }

          .esmi-page .pathway-section .pathway-card__content h3 {
            margin: 0 0 6px !important;
            font-size: 22px !important;
            line-height: 1.2 !important;
          }

          .esmi-page .pathway-section .pathway-sub {
            margin: 0 0 12px !important;
            font-size: 16px !important;
            line-height: 1.45 !important;
          }

          .esmi-page .pathway-section .pathway-body {
            margin: 0 0 16px !important;
            font-size: 17px !important;
            line-height: 1.62 !important;
          }

          /* Critical fix: one point per row, never 2-column */
          .esmi-page .pathway-section .pathway-items {
            display: grid !important;
            grid-template-columns: minmax(0, 1fr) !important;
            grid-auto-flow: row !important;
            width: 100% !important;
            max-width: 100% !important;
            gap: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
          }

          .esmi-page .pathway-section .pathway-item {
            display: grid !important;
            grid-template-columns: 8px minmax(0, 1fr) !important;
            align-items: center !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            min-height: 48px !important;
            margin: 0 !important;
            padding: 11px 0 !important;
            gap: 10px !important;
            border: 0 !important;
            border-bottom: 1px solid rgba(255,255,255,.13) !important;
            border-radius: 0 !important;
            background: transparent !important;
            overflow: visible !important;
          }

          .esmi-page .pathway-section .pathway-item:last-child {
            border-bottom: 0 !important;
          }

          .esmi-page .pathway-section .pathway-item > span {
            display: block !important;
            width: 6px !important;
            min-width: 6px !important;
            height: 6px !important;
            min-height: 6px !important;
            border-radius: 50% !important;
          }

          .esmi-page .pathway-section .pathway-item strong {
            display: block !important;
            width: 100% !important;
            min-width: 0 !important;
            max-width: 100% !important;
            font-size: 15.5px !important;
            line-height: 1.45 !important;
            white-space: normal !important;
            word-break: normal !important;
            overflow-wrap: break-word !important;
          }
        }

        @media (max-width: 390px) {
          .esmi-page .pathway-section .wrap {
            width: calc(100% - 22px) !important;
          }

          .esmi-page .pathway-section .pathway-tabs {
            gap: 8px !important;
          }

          .esmi-page .pathway-section .pathway-tab {
            grid-template-columns: 26px minmax(0,1fr) !important;
            min-height: 56px !important;
            padding: 9px 10px !important;
            font-size: 14.5px !important;
          }

          .esmi-page .pathway-section .pathway-card__content {
            padding: 20px 16px !important;
          }
        }


        /* =========================================================
           ESMI x BERGMAN TRIATHLON 2026 PARTNER SECTION — TEXT ONLY
           ========================================================= */
        .sports-partner-section {
          position: relative;
          padding: 64px 0;
          overflow: hidden;
          background:
            radial-gradient(circle at 12% 14%, rgba(215,181,109,.12), transparent 28%),
            radial-gradient(circle at 88% 76%, rgba(13,129,130,.10), transparent 30%),
            linear-gradient(180deg, #FFFFFF 0%, #F3FBFA 100%);
          border-top: 1px solid rgba(13,129,130,.12);
          border-bottom: 1px solid rgba(13,129,130,.12);
        }

        .sports-partner-card {
          position: relative;
          max-width: 900px;
          margin: 0 auto;
          padding: 38px 40px;
          border: 1px solid rgba(13,129,130,.16);
          border-left: 4px solid ${C.gold};
          border-radius: 26px;
          background: #FFFFFF;
          box-shadow: 0 20px 52px rgba(13,129,130,.09);
          text-align: center;
        }

        .sports-partner-card .tag {
          margin-bottom: 16px;
        }

        .sports-partner-card .section-title {
          margin: 0 auto 14px;
          max-width: 760px;
          font-size: clamp(34px, 4vw, 54px);
          line-height: 1.04;
        }

        .sports-partner-card .section-title em {
          color: ${C.gold};
        }

        .sports-partner-card .section-copy {
          max-width: 650px;
          margin: 0 auto 24px;
          text-align: center;
        }

        .sports-partner-points {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .sports-partner-points span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 42px;
          padding: 0 16px;
          border: 1px solid rgba(13,129,130,.16);
          border-radius: 999px;
          background: ${C.tealFaint};
          color: ${C.teal};
          font-size: 14px;
          font-weight: 900;
          letter-spacing: .05em;
          text-transform: uppercase;
        }

        @media (max-width: 767px) {
          .sports-partner-section {
            padding: 44px 0;
          }

          .sports-partner-card {
            padding: 26px 18px;
            border-radius: 20px;
            text-align: left;
          }

          .sports-partner-card .section-title {
            margin-left: 0;
            margin-right: 0;
            font-size: 30px;
            line-height: 1.06;
          }

          .sports-partner-card .section-copy {
            margin-left: 0;
            margin-right: 0;
            text-align: left;
            font-size: 17px !important;
            line-height: 1.62 !important;
          }

          .sports-partner-points {
            justify-content: flex-start;
            gap: 8px;
          }

          .sports-partner-points span {
            min-height: 38px;
            padding: 0 12px;
            font-size: 13.5px;
          }
        }



        /* ─── SPORTS MEDICINE PARTNERSHIPS ───────────────────────────── */
        .sports-partner-section {
          position: relative;
          padding: 72px 0 78px;
          background:
            radial-gradient(circle at 90% 8%, rgba(215,181,109,.12), transparent 26%),
            linear-gradient(180deg, #F7FCFB 0%, #EEF8F7 100%);
          overflow: hidden;
        }

        .sports-partner-head {
          max-width: 760px;
          margin-bottom: 30px;
        }

        .sports-partner-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0,1fr));
          gap: 20px;
          align-items: stretch;
        }

        .sports-partner-card {
          position: relative;
          min-height: 100%;
          padding: 30px 30px 28px;
          overflow: hidden;
          border: 1px solid rgba(13,129,130,.14);
          border-top: 3px solid #D7B56D;
          border-radius: 24px;
          background: rgba(255,255,255,.96);
          box-shadow: 0 18px 46px rgba(13,129,130,.09);
        }

        .sports-partner-card--stride {
          background:
            linear-gradient(145deg, rgba(255,255,255,.98), rgba(241,249,248,.98));
        }

        .sports-partner-label {
          display: inline-flex;
          margin-bottom: 13px;
          color: #A47B2F;
          font-size: 11px;
          line-height: 1.35;
          font-weight: 900;
          letter-spacing: .11em;
          text-transform: uppercase;
        }

        .sports-partner-card h3 {
          margin: 0;
          color: #0D8182;
          font-family: "DM Serif Display","Playfair Display",Georgia,serif;
          font-size: clamp(28px, 3vw, 38px);
          line-height: 1.08;
          font-weight: 400;
        }

        .sports-partner-card h3 em {
          color: #0D8182;
          font-style: italic;
        }

        .sports-partner-card > p {
          margin: 15px 0 0;
          color: #557171;
          font-size: 16px;
          line-height: 1.7;
        }

        .sports-partner-points {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 20px;
        }

        .sports-partner-points span {
          display: inline-flex;
          align-items: center;
          min-height: 34px;
          padding: 0 12px;
          border: 1px solid rgba(13,129,130,.14);
          border-radius: 999px;
          background: rgba(13,129,130,.07);
          color: #0D8182;
          font-size: 12px;
          font-weight: 800;
        }

        .sports-partner-support-copy {
          margin-top: 18px;
          padding-top: 16px;
          border-top: 1px solid rgba(13,129,130,.12);
          color: #557171;
          font-size: 14px;
          line-height: 1.65;
        }

        @media (max-width: 820px) {
          .sports-partner-grid {
            grid-template-columns: 1fr;
          }

          .sports-partner-card {
            padding: 24px 22px;
          }
        }

        @media (max-width: 520px) {
          .sports-partner-section {
            padding: 52px 0 58px;
          }

          .sports-partner-head {
            margin-bottom: 22px;
          }

          .sports-partner-card h3 {
            font-size: 27px;
          }

          .sports-partner-card > p {
            font-size: 15px;
          }

          .sports-partner-support-copy {
            font-size: 13.5px;
          }
        }

      `}</style>
    </>
  );
}
