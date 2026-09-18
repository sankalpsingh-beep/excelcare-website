import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../components/home/ContactFooter";
import visionMissionBg from "../assets/images/About/vision-mission-bg.jpg";
import visionImage from "../assets/images/About/unnamed.webp";
import statImage1 from "../assets/images/About/EC-1.jpg";
import statImage2 from "../assets/images/About/EC-11.jpg";
import statImage3 from "../assets/images/About/EC-91.jpg";
import statImage4 from "../assets/images/About/EC-103.jpg";
import statImage5 from "../assets/images/About/EC-84 (1).jpg";
import statImage6 from "../assets/images/About/EC-73.jpg";
import drSureshCardiologyImg from "../assets/images/About/suresh.jpeg";
import drRoopaGeriatricsImg from "../assets/images/About/Dr Roopa Suresh Geriatrics (2).png";
import drSureshFounderImg from "../assets/images/About/suresh.jpeg";
import drSumaPulmonologyImg from "../assets/images/Doctors/New folder/Dr Suma P Kumar Pulmonaology.png";
import drBarathOrthopaedicsImg from "../assets/images/Doctors/New folder/Dr Barath Suresh Orthopedics.jpeg";
import aboutImage from "../assets/images/About/about.png";
import aboutHeroVideo from "../assets/images/About/a.mp4";

import {
  ChevronRight,
  Users,
  Heart,
  Eye,
  Target,
  Phone,
  MapPin,
  Star,
  CheckCircle,
  ArrowRight,
  Ambulance,
  Microscope,
  HeartPulse,
  BedDouble,
  Zap,
} from "lucide-react";

//  Utility: Count-Up on scroll 
function CountUp({ target, suffix = "", duration = 1400 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let current = 0;
        const steps = 50;
        const increment = target / steps;
        const interval = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(interval);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

//  Utility: Fade-in on scroll 
function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

//  Data 
const leadership = [
  {
    name: "Dr. Suresh Krishnamurthy",
    role: "Founder, Excelcare Hospital",
    credentials:
      "American Board Certified Cardiologist  Senior Academic Leader",
    image: drSureshCardiologyImg,
    profileLink: "/doctors/dr-suresh-krishnamurthy",
    bio: [
      "Dr. Suresh Krishnamurthy is an American Board Certified Cardiologist and a senior academic leader serving as Director of the PES University Institute of Medical Sciences, Bangalore, and PES Institute of Medical Sciences, Kuppam, Andhra Pradesh.",
      "An alumnus of Madras Medical College, he completed both his MBBS and MD with distinction before pursuing advanced training in Internal Medicine and Cardiology in the United Kingdom and the United States.",
      "During his tenure in the U.S., he held key leadership roles, including Director of Heart Failure Services and Associate Director of the Cardiovascular Fellowship Training Program at the State University of New York, Stony Brook.",
      "Guided by a vision to deliver ethical, high-quality and affordable healthcare, Dr. Suresh founded Excelcare Hospital in South Bangalore. The institution reflects his belief in compassionate, integrity-driven medical practice and his dedication to serving the community.",
      "He also holds an Executive MBA in Healthcare Administration and a Postgraduate Diploma in Medical Law and Ethics from the National Law School of India University.",
    ],
    highlights: [
      "American Board Certified Cardiologist",
      "Director, PES University Institute of Medical Sciences",
      "Advanced training in the UK and USA",
      "Executive MBA in Healthcare Administration",
      "Postgraduate Diploma in Medical Law and Ethics",
    ],
    initials: "SK",
    color: "#0D8182",
  },
  {
    name: "Dr. Roopa Suresh",
    role: "Associate Managing Director and Consultant Geriatrician",
    credentials:
      "MBBS with Honors  American Board Certified in Internal Medicine and Geriatric Medicine",
    image: drRoopaGeriatricsImg,
    profileLink: "/doctors/dr-roopa-suresh",
    bio: [
      "Dr. Roopa Suresh completed her MBBS with Honors from KIMS, Bangalore, in 1995. She subsequently pursued advanced training in the United States in Internal Medicine and Geriatric Medicine at the State University of New York, Stony Brook.",
      "She is dual American Board-certified in Internal Medicine and Geriatric Medicine, bringing international expertise and decades of experience to the care of older adults.",
      "Dr. Suresh served as a faculty member in the Department of Geriatrics at SUNY Stony Brook until 2005, where she combined clinical practice with teaching and research.",
      "She serves as the Associate Managing Director and Consultant Geriatrician at Excelcare Hospital, where she has been instrumental in developing comprehensive services for older adults.",
      "She also serves as Associate Medical Director at P.E.S. Medical College, Kuppam, and the PES University Institute of Medical Sciences & Research, Electronic City, Bengaluru.",
      "Her approach emphasises comprehensive geriatric assessment, preventive care, healthy ageing, medication optimisation, functional independence, caregiver support and multidisciplinary care.",
    ],
    highlights: [
      "Dual American Board certification",
      "Advanced training at SUNY Stony Brook",
      "Former faculty member in Geriatric Medicine",
      "Associate Managing Director, Excelcare Hospital",
      "Consultant Geriatrician",
      "Focus on comprehensive healthy ageing",
    ],
    initials: "RS",
    color: "#0D8182",
  },
  {
    name: "Dr. Suma Prasanna Kumar",
    role: "Medical Director and Consultant Pulmonologist",
    credentials:
      "MBBS  MRCP  MD  CCST (UK)  European Diploma in Respiratory Medicine",
    image: drSumaPulmonologyImg,
    profileLink: "/doctors/dr-suma-prasanna-kumar",
    bio: [
      "Dr. Suma Prasanna Kumar is the Medical Director and Consultant Pulmonologist at Excelcare Hospital, with 30 years of clinical experience in respiratory medicine.",
      "She completed her MBBS from Bangalore Medical College and underwent General Medicine training in the United Kingdom, followed by advanced training in General and Respiratory Medicine across South East London hospitals.",
      "She obtained a research MD from Glasgow University, where her work focused on respiratory muscle strength in neuromuscular diseases.",
      "Before returning to India, she worked as a Consultant Pulmonologist at MayDay Hospital and at the Lane Fox Unit, Guys and St. Thomas Hospital, London.",
      "At Excelcare Hospital, she has helped establish a comprehensive lung disease unit focused on ethical, evidence-based and patient-centred care.",
      "Her clinical interests include asthma, COPD, pulmonary fibrosis, sleep medicine, critical care and respiratory muscle weakness associated with neuromuscular disorders.",
    ],
    highlights: [
      "Medical Director, Excelcare Hospital",
      "30 years of clinical experience",
      "UK-trained respiratory specialist",
      "Former Consultant Pulmonologist in London",
      "Research MD from Glasgow University",
      "Expertise in asthma, COPD and sleep medicine",
    ],
    initials: "SP",
    color: "#0D8182",
  },
  {
    name: "Dr. Barath Suresh",
    role: "Assistant Medical Director and Consultant Orthopaedic Sports Medicine Surgeon",
    credentials:
      "MBBS  MS Orthopaedics  FIAS  ISAKOS-Affiliated Fellowship",
    image: drBarathOrthopaedicsImg,
    profileLink: "/doctors/dr-barath-suresh",
    bio: [
      "Dr. Barath Suresh is the Assistant Medical Director at Excelcare Hospital and a Consultant Orthopaedic Sports Medicine and Arthroscopy Surgeon.",
      "He completed his MBBS from Ramaiah Medical College and MS in Orthopaedics from Sri Ramachandra Institute of Higher Education and Research.",
      "He has completed advanced fellowship training in arthroscopy and sports medicine, including FIAS training affiliated with ISAKOS.",
      "He also serves as co-lead of the Excelcare Sports Medicine Institute, supporting athletes and active individuals through injury evaluation, treatment, rehabilitation planning and safe return to activity.",
      "His clinical focus includes arthroscopic surgery, ACL reconstruction, meniscal repair, multiligament injuries, hip arthroscopy and comprehensive sports injury care.",
      "His approach combines evidence-based treatment with clear guidance and patient-centred recovery goals.",
    ],
    highlights: [
      "Assistant Medical Director, Excelcare Hospital",
      "Co-lead, Excelcare Sports Medicine Institute",
      "Consultant Orthopaedic Sports Medicine Surgeon",
      "Advanced arthroscopy fellowship training",
      "Expertise in ACL and meniscal injuries",
      "Focus on safe return-to-sport outcomes",
    ],
    initials: "BS",
    color: "#0D8182",
  },
];

const hospitalStatistics = [
  {
    value: "2010",
    label: "Year Established",
    title: "Serving South Bangalore Since 2010",
    description:
      "Excelcare Hospital has been serving families in South Bangalore as a trusted multispeciality healthcare destination since 2010.",
    image: statImage1,
    imagePosition: "center",
  },
  {
    value: "3.6 lakhs",
    label: "Total Patients Served",
    title: "Trusted by 3.6 Lakh Patients",
    description:
      "Over 3.6 lakh patients have trusted Excelcare Hospital for consultations, diagnostics, procedures, emergency care and inpatient support.",
    image: statImage2,
    imagePosition: "center",
  },
  {
    value: "15+",
    label: "Specialities",
    title: "Comprehensive Specialist Care",
    description:
      "More than 15 medical and surgical specialities support coordinated treatment and multidisciplinary decision-making under one roof.",
    image: statImage3,
    imagePosition: "center",
  },
  {
    value: "30+",
    label: "Consultant Doctors",
    title: "Experienced Consultant Team",
    description:
      "A team of more than 30 consultant doctors supports patients with focused expertise, ethical practice and collaborative clinical care.",
    image: statImage4,
    imagePosition: "center",
  },
  {
    value: "100",
    label: "Hospital Beds",
    title: "100-Bed Hospital Facility",
    description:
      "The 100-bed facility is designed to support medical, surgical, recovery and monitored inpatient care in a patient-friendly environment.",
    image: statImage5,
    imagePosition: "center",
  },
  {
    value: "20",
    label: "ICU Beds",
    title: "Advanced Critical-Care Capacity",
    description:
      "Twenty ICU beds support close monitoring, respiratory support and coordinated management for critically ill patients.",
    image: statImage6,
    imagePosition: "center",
  },
  {
    value: "4",
    label: "Operation Theatres",
    title: "Modern Surgical Infrastructure",
    description:
      "Four operation theatres support planned and emergency procedures across multiple surgical specialities.",
    image: statImage4,
    imagePosition: "center",
  },
  {
    value: "24/7",
    label: "Emergency Availability",
    title: "Round-the-Clock Emergency Care",
    description:
      "Emergency services are available 24/7 to support timely assessment, stabilisation and urgent care when patients need immediate attention.",
    image: statImage2,
    imagePosition: "center",
  },
  {
    value: "24/7",
    label: "Ambulance Availability",
    title: "Always-Available Ambulance Support",
    description:
      "Round-the-clock ambulance availability helps patients access emergency and hospital care without delay.",
    image: statImage3,
    imagePosition: "center",
  },
  {
    value: "NABH",
    label: "Accreditation",
    title: "NABH-Accredited Hospital",
    description:
      "NABH accreditation reflects structured hospital processes, patient-safety standards and a commitment to continuous quality improvement.",
    image: statImage4,
    imagePosition: "center",
  },
  {
    value: "10,000+",
    label: "Surgeries & Procedures",
    title: "10,000+ Surgeries and Procedures",
    description:
      "Excelcare Hospital has completed more than 10,000 surgeries and procedures with coordinated pre-operative, operative and post-operative care.",
    image: statImage5,
    imagePosition: "center",
  },
  {
    value: "5,000+",
    label: "Knee Replacement Surgeries",
    title: "5,000+ Knee Replacement Surgeries",
    description:
      "The orthopaedic team has completed more than 5,000 knee replacement surgeries, supported by specialist surgical care and rehabilitation planning.",
    image: statImage6,
    imagePosition: "center",
  },
];

const values = [
  {
    icon: <Heart size={22} />,
    title: "Patient First",
    desc: "Every clinical decision, every protocol, every investment is evaluated through one lens  what is best for the patient in front of us.",
  },
  {
    icon: <Star size={22} />,
    title: "Clinical Excellence",
    desc: "We hold ourselves to global standards. Our physicians trained abroad bring international best practices directly to Bangalore.",
  },
  {
    icon: <Users size={22} />,
    title: "Accessible Care",
    desc: "World-class healthcare should not require a flight. We exist to make expert specialty care available in your neighbourhood.",
  },
  {
    icon: <CheckCircle size={22} />,
    title: "Transparency",
    desc: "We believe patients and families deserve honest answers  about diagnosis, about costs, about outcomes. No surprises.",
  },
];

const carePathways = [
  {
    label: "24/7 Emergency",
    description: "Immediate assessment and stabilisation",
    icon: <Ambulance size={19} />,
  },
  {
    label: "Diagnostics",
    description: "Laboratory and advanced imaging support",
    icon: <Microscope size={19} />,
  },
  {
    label: "Surgical Care",
    description: "Specialist surgical teams and theatres",
    icon: <HeartPulse size={19} />,
  },
  {
    label: "Advanced ICU",
    description: "Continuous critical-care monitoring",
    icon: <BedDouble size={19} />,
  },
];

//  Interactive Hospital Statistics Section 
function HospitalStatisticsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAllStats, setShowAllStats] = useState(false);
  const visibleStatistics = showAllStats ? hospitalStatistics : hospitalStatistics.slice(0, 6);
  const activeStat = hospitalStatistics[activeIndex];
  const [activeImage, setActiveImage] = useState(activeStat.image);

  useEffect(() => {
    setActiveImage(activeStat.image || visionImage);
  }, [activeStat.image]);

  function showPreviousStat() {
    setActiveIndex((current) =>
      current === 0 ? hospitalStatistics.length - 1 : current - 1
    );
  }

  function showNextStat() {
    setActiveIndex((current) =>
      current === hospitalStatistics.length - 1 ? 0 : current + 1
    );
  }

  return (
    <section className="au-section au-statistics-section">
      <div className="au-statistics-pattern" aria-hidden="true" />

      <div className="au-container au-statistics-inner">
        <FadeIn className="au-statistics-header">
          <div className="au-eyebrow">Excelcare at a Glance</div>
          <h2 className="au-section-title au-centered">
            Our strength in <em>numbers.</em>
          </h2>
          <p className="au-statistics-intro">
            Explore the people, infrastructure and clinical capabilities that
            support every stage of the patient journey at Excelcare Hospital.
          </p>
        </FadeIn>

        <div className="au-stats-split-layout">
          <div className="au-stats-list">
            <div className="au-stats-list-line" aria-hidden="true" />

            {visibleStatistics.map((stat, index) => {
              const isActive = activeIndex === index;

              return (
                <button
                  key={stat.label}
                  type="button"
                  className={`au-stats-list-item ${isActive ? "active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                >
                  <span className="au-stats-list-marker"><span /></span>

                  <span className="au-stats-list-content">
                    <span className="au-stats-list-meta">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{stat.value}</strong>
                    </span>
                    <span className="au-stats-list-label">{stat.label}</span>
                    <span className="au-stats-list-desc">{stat.description}</span>
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              className="au-compact-toggle au-stats-toggle"
              onClick={() => {
                setShowAllStats((value) => !value);
                if (showAllStats && activeIndex > 5) setActiveIndex(0);
              }}
            >
              {showAllStats ? "Show fewer statistics" : "View all statistics"}
            </button>
          </div>

          <FadeIn delay={120} className="au-stats-preview">
            <div
              key={activeStat.label}
              className="au-stats-preview-image"
            >
              <img
                src={activeImage}
                alt={`${activeStat.label} at Excelcare Hospital`}
                className="au-stats-preview-photo"
                style={{
                  objectPosition: activeStat.imagePosition || "center",
                }}
                loading="eager"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  setActiveImage(visionImage);
                }}
              />

              <div className="au-stats-preview-overlay" />
              <div className="au-stats-preview-top">
                <span>Excelcare Hospital</span>
                <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              </div>
              <div className="au-stats-preview-value">
                <strong>{activeStat.value}</strong>
                <span>{activeStat.label}</span>
              </div>
            </div>

            <div className="au-stats-preview-body">
              <div className="au-stats-preview-progress">
                <span>Hospital statistic</span>
                <span>{String(hospitalStatistics.length).padStart(2, "0")}</span>
              </div>
              <div className="au-stats-progress-track">
                <span
                  style={{
                    width: `${((activeIndex + 1) / hospitalStatistics.length) * 100}%`,
                  }}
                />
              </div>

              <h3>{activeStat.title}</h3>
              <p>{activeStat.description}</p>

              <div className="au-stats-preview-footer">
                <div className="au-stats-preview-dots">
                  {hospitalStatistics.map((stat, index) => (
                    <button
                      key={`${stat.label}-dot`}
                      type="button"
                      className={activeIndex === index ? "active" : ""}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`View ${stat.label}`}
                    />
                  ))}
                </div>

                <div className="au-stats-navigation">
                  <button type="button" onClick={showPreviousStat}>Previous</button>
                  <button type="button" onClick={showNextStat}>Next</button>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

//  Enhanced CTA Section 
function EnhancedCTA() {
  return (
    <section className="au-cta-v2">
      <div className="au-cta-v2-bg">
        <img
          src="https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1600&q=80"
          alt=""
          className="au-cta-v2-bg-img"
          aria-hidden="true"
        />
        <div className="au-cta-v2-bg-overlay" />
      </div>

      <div className="au-cta-v2-orb au-cta-v2-orb-1" aria-hidden="true" />
      <div className="au-cta-v2-orb au-cta-v2-orb-2" aria-hidden="true" />

      <div className="au-container au-cta-v2-inner">
        <FadeIn className="au-cta-v2-header">
          <div className="au-eyebrow au-cta-eyebrow">
            <Zap size={12} />
            We're here when you need us
          </div>

          <h2 className="au-cta-v2-title">
            Take the next step towards
            <br />
            <em>better health.</em>
          </h2>

          <p className="au-cta-v2-sub">
            Consult with a specialist, explore our departments, or simply call us
             we're here around the clock.
          </p>

          <div className="au-cta-v2-actions">
            <Link to="/book-appointment" className="au-cta-primary-btn">
                    Request an Appointment

              <ChevronRight size={16} />
            </Link>

            <Link to="/specialities" className="au-cta-secondary-btn">
              View Specialities
              <ArrowRight size={15} />
            </Link>

            <a href="tel:08049058810" className="au-cta-call-btn">
              <Phone size={15} />
              080-49058810
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={220}>
          <div className="au-cta-v2-trust">
            {[
              "NABH Accredited",
              "30+ Specialist Doctors",
              "No hidden billing",
              "Banashankari, Bangalore",
            ].map((item, i) => (
              <div key={i} className="au-cta-v2-trust-item">
                <CheckCircle size={13} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

//  Main Component 
export default function AboutUs() {
  const [activeLeader, setActiveLeader] = useState(0);
  const [showFounderMore, setShowFounderMore] = useState(false);
  const [showLeaderMore, setShowLeaderMore] = useState(false);
  const [showWhyMore, setShowWhyMore] = useState(false);
  const heroVideoRef = useRef(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    video.muted = true;
    const playVideo = () => {
      video.play().catch(() => {
        // Playback will start after the browser receives the first interaction.
      });
    };

    playVideo();
    video.addEventListener("canplay", playVideo);
    return () => video.removeEventListener("canplay", playVideo);
  }, []);

  return (
    <>
      {/*  HERO  */}
      <section className="au-hero">
        <div className="au-hero-bg" />
        <div className="au-hero-overlay" />
        <div className="au-container au-hero-inner">
          <div className="au-hero-layout">
            <FadeIn className="au-hero-copy">
              <div className="au-eyebrow">
                <MapPin size={12} />
                Banashankari  Bangalore
              </div>

              <h1 className="au-hero-title">
  Expert Care, Advanced Treatment,{" "}
  <em> Compassionate Healing.</em>
</h1>

<p className="au-hero-sub">
  Excelcare Hospital was established by physicians trained in the USA and UK
  with a shared purpose  to bring trusted specialist expertise and
  international standards of care closer to families in South Bangalore.
</p>
              <div className="au-hero-actions">
                <Link to="/book-appointment" className="au-btn-primary">
                        Request an Appointment

                  <ChevronRight size={15} />
                </Link>

                <a href="tel:08049058810" className="au-btn-ghost">
                  <span className="au-phone-icon">
                    <Phone size={16} />
                  </span>
                  <span className="au-phone-number">080-49058810</span>
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={180} className="au-hero-video-wrap">
              <video
                ref={heroVideoRef}
                className="au-hero-video"
                src={aboutHeroVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Excelcare Hospital overview"
              />
            </FadeIn>
          </div>
        </div>

        <div className="au-hero-stat-row">
          {[
            { n: 15, suffix: "+", label: "Specialities" },
            { n: 30, suffix: "+", label: "Consultant Doctors" },
            { fixed: "3.6L", label: "Patients Served" },
            { fixed: "NABH", label: "Accredited" },
            { fixed: "24/7", label: "Emergency Care" },
          ].map((item, index) => (
            <div key={index} className="au-hero-stat">
              <strong className="au-hero-stat-number">
                {item.fixed ? item.fixed : <CountUp target={item.n} suffix={item.suffix} />}
              </strong>
              <span className="au-hero-stat-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/*  FOUNDER'S THOUGHT  */}
<section className="au-section au-founders">
  <div className="au-container au-founders-grid">
    <FadeIn className="au-founders-image-wrap">
      <div className="au-founders-image-placeholder">
        <img
          src={drSureshFounderImg}
          alt="Dr. Suresh Krishnamurthy, Founder of Excelcare Hospital"
          className="au-founders-image"
        />
      </div>
      <div className="au-founders-badge">
        <span className="au-badge-year">Est. 2010</span>
        <span className="au-badge-loc">Banashankari, Bangalore</span>
      </div>
    </FadeIn>

    <FadeIn delay={120} className="au-founders-text">
      <div className="au-eyebrow au-eyebrow-dark">Founder&apos;s Thought</div>

      <h2 className="au-section-title">
        Specialist-driven healthcare, <em>closer to home.</em>
      </h2>

      <p className="au-body-text" style={{ marginTop: "20px" }}>
        Excelcare Hospital was founded with a commitment to bring trusted,
        specialist-driven healthcare closer to families in South Bangalore.
        Guided by our experience in leading medical institutions across the UK
        and USA, we built Excelcare on three uncompromising principles: clinical
        excellence, ethical practice, and compassionate patient care.
      </p>

      {showFounderMore && (
        <div className="au-collapsible-copy">
          <p className="au-body-text">
            Our team of specialists, nurses and support staff work together to
            deliver advanced medical treatments in an environment that is warm,
            transparent and centred around your needs. From diagnosis to recovery,
            we ensure every patient receives personalised attention, clear
            communication and the highest standards of safety.
          </p>

          <p className="au-body-text">
            At Excelcare, we believe world-class healthcare should be accessible,
            approachable and deeply human and that belief continues to shape every
            decision we make.
          </p>
        </div>
      )}

      <button
        type="button"
        className="au-compact-toggle"
        onClick={() => setShowFounderMore((value) => !value)}
      >
        {showFounderMore ? "Read less" : "Read founder's message"}
      </button>
    </FadeIn>
  </div>
</section>


      {/*  VISION & MISSION  */}
<section
  className="au-section au-vm"
  style={{ backgroundImage: `url(${visionMissionBg})` }}
>
  <div className="au-vm-overlay" />
  <div className="au-container au-vm-content">
    <FadeIn className="au-vm-header">
      <div className="au-eyebrow">Our Purpose</div>
      <h2 className="au-section-title au-centered">
        Care, Compassion and Cure
      </h2>
    </FadeIn>

    <div className="au-vm-grid">
      <FadeIn delay={0} className="au-vm-card au-vm-card--vision">
        <div className="au-vm-icon"><Eye size={24} /></div>
        <div className="au-vm-label">Vision</div>
        <h3 className="au-vm-heading">
          To be a trusted healthcare destination known for clinical excellence,
          ethical care and compassionate service.
        </h3>

        <div className="au-vm-image-wrap">
          <img
            src={visionImage}
            alt="Excelcare Hospital patient care"
            className="au-vm-image"
          />
        </div>
      </FadeIn>

      <FadeIn delay={100} className="au-vm-card au-vm-card--mission">
        <div className="au-vm-icon"><Target size={24} /></div>
        <div className="au-vm-label">Mission</div>
        <h3 className="au-vm-heading">
          Delivering specialist healthcare with safety, transparency and empathy.
        </h3>

        <div className="au-vm-mission-list">
          <div className="au-vm-mission-item">
            <span className="au-vm-mission-number">01</span>
            <p className="au-vm-body">
              To combine global medical expertise with personalised,
              compassionate care.
            </p>
          </div>

          <div className="au-vm-mission-item">
            <span className="au-vm-mission-number">02</span>
            <p className="au-vm-body">
              To uphold the highest standards of safety, transparency and
              ethical practice.
            </p>
          </div>

          <div className="au-vm-mission-item">
            <span className="au-vm-mission-number">03</span>
            <p className="au-vm-body">
              To invest in advanced technology, skilled specialists and
              continuous improvement.
            </p>
          </div>

          <div className="au-vm-mission-item">
            <span className="au-vm-mission-number">04</span>
            <p className="au-vm-body">
              To design every patient experience with precision, empathy and
              respect.
            </p>
          </div>

          <div className="au-vm-mission-item">
            <span className="au-vm-mission-number">05</span>
            <p className="au-vm-body">
              To inspire trust by delivering outcomes that reflect our
              commitment to excellence.
            </p>
          </div>
        </div>
      </FadeIn>
    </div>

    <div className="au-values-grid">
      {values.map((v, i) => (
        <FadeIn key={i} delay={i * 80} className="au-value-card">
          <div className="au-value-icon">{v.icon}</div>
          <h4 className="au-value-title">{v.title}</h4>
          <p className="au-value-desc">{v.desc}</p>
        </FadeIn>
      ))}
    </div>
  </div>
</section>

      {/*  HOSPITAL STATISTICS  */}
      <HospitalStatisticsSection />

      {/*  LEADERSHIP TEAM  */}
      <section className="au-section au-leadership">
        <div className="au-container">
          <FadeIn className="au-vm-header">
            <div className="au-eyebrow">Leadership</div>
            <h2 className="au-section-title au-centered">
              The physicians and leaders who built Excelcare Hospital.
            </h2>
          </FadeIn>

          <div className="au-leader-tabs">
            {leadership.map((l, i) => (
              <button
                key={i}
                className={`au-leader-tab ${i === activeLeader ? "active" : ""}`}
                onClick={() => { setActiveLeader(i); setShowLeaderMore(false); }}
              >
                <div className="au-leader-tab-avatar" style={{ background: l.color }}>
                  {l.initials}
                </div>
                <div className="au-leader-tab-meta">
                  <span className="au-leader-tab-name">{l.name}</span>
                  <span className="au-leader-tab-role">{l.role}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="au-leader-panel">
            <div
  className="au-leader-avatar-lg"
  style={{
    backgroundColor: leadership[activeLeader].color,
  }}
>
  {leadership[activeLeader].image ? (
    <img
      key={leadership[activeLeader].name}
      src={leadership[activeLeader].image}
      alt={leadership[activeLeader].name}
      className="au-leader-image"
    />
  ) : (
    <>
      <span>{leadership[activeLeader].initials}</span>
      <div className="au-leader-avatar-note">
        Replace with photo
      </div>
    </>
  )}
</div>

            <div className="au-leader-detail">
              <p className="au-leader-credentials">
                {leadership[activeLeader].credentials}
              </p>

              <h3 className="au-leader-name">
                {leadership[activeLeader].name}
              </h3>

              <p className="au-leader-role-badge">
                {leadership[activeLeader].role}
              </p>

              <div className="au-leader-bio-list">
                {(Array.isArray(leadership[activeLeader].bio)
                  ? leadership[activeLeader].bio.slice(0, showLeaderMore ? undefined : 2)
                  : [leadership[activeLeader].bio]
                ).map((para, index) => (
                  <p key={index} className="au-leader-bio">
                    {para}
                  </p>
                ))}
              </div>

              {showLeaderMore && leadership[activeLeader].highlights && (
                <div className="au-leader-highlights">
                  {leadership[activeLeader].highlights.map((item, index) => (
                    <span key={index} className="au-leader-highlight">
                      {item}
                    </span>
                  ))}
                </div>
              )}

              {Array.isArray(leadership[activeLeader].bio) && leadership[activeLeader].bio.length > 2 && (
                <button
                  type="button"
                  className="au-compact-toggle"
                  onClick={() => setShowLeaderMore((value) => !value)}
                >
                  {showLeaderMore ? "Show less" : "Read full profile"}
                </button>
              )}

              {leadership[activeLeader].profileLink && (
                <Link
                  to={leadership[activeLeader].profileLink}
                  className="au-leader-profile-link"
                >
                  View Doctor Profile
                  <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/*  WHY Excelcare Hospital  */}
      <section className="au-section au-why">
        <div className="au-container au-why-grid">
          <FadeIn className="au-why-text">
            <div className="au-eyebrow">Why Choose Us</div>
            <h2 className="au-section-title">
              The difference that training,
              <br />
              <em>technology and trust</em> make.
            </h2>
            <ul className="au-why-list">
              {[
                "Experienced multidisciplinary consultant team with international experience",
                "NABH-aligned quality and patient-safety systems",
                "24/7 emergency and critical-care support",
                "Modern diagnostic and treatment facilities",
                "Coordinated care across multiple specialities",
                "Convenient access for patients in South Bangalore",
                "Patient-focused communication and follow-up",
                "Affordable corporate care",
                "Natural Bypass Treatment (EECP Treatment) for heart disease",
                "Sports Medicine Institute",
              ].slice(0, showWhyMore ? undefined : 5).map((pt, i) => (
                <li key={i} className="au-why-item">
                  <ArrowRight size={14} className="au-why-arrow" />
                  {pt}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="au-compact-toggle"
              onClick={() => setShowWhyMore((value) => !value)}
            >
              {showWhyMore ? "Show fewer reasons" : "View all reasons"}
            </button>

            <Link
              to="/book-appointment"
              className="au-btn-primary"
              style={{ marginTop: 18, display: "inline-flex" }}
            >
                       Request an Appointment
<ChevronRight size={15} />
            </Link>
          </FadeIn>

          <FadeIn delay={120} className="au-why-image-wrap">
            <div className="au-why-image-placeholder">
              <img
                src={aboutImage}
                alt="Excelcare Hospital facilities and patient care"
                className="au-why-image"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="au-why-floating-card">
              <div className="au-wfc-number">3.6L+</div>
              <div className="au-wfc-label">Patients served</div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/*  ENHANCED CTA STRIP  */}
      <EnhancedCTA />

      <ContactFooter />

      {/*  STYLES  */}
      <style>{`
        

        /*  Tokens  */
      :root {
  --brand-primary: #0D8182;
  --brand-primary-dark: #0D8182;
  --brand-primary-deep: #0D8182;
  --brand-primary-light: #E8F5F3;
  --brand-dark: #0D8182;
  --brand-mid: #0D8182;

  /* updated gold */
  --brand-accent: #d7b56d;
  --brand-accent-pale: rgba(215, 181, 109, 0.14);

  --text-primary: #0D8182;
  --text-body: #476762;
  --text-muted: rgba(18, 63, 57, 0.58);
  --white: #FFFFFF;
  --off-white: #F3F9F8;
  --border: rgba(13, 129, 130, 0.14);
  --font-display: "DM Serif Display", serif;
  --font-body: "DM Sans", sans-serif;
  --max-w: 1200px;
  --section-pad: 96px 24px;
}

        .au-container { max-width: var(--max-w); margin: 0 auto; padding: 0 24px; }
        .au-section { padding: var(--section-pad); }

        .au-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--brand-accent);
          font-family: var(--font-body);
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }
        .au-eyebrow-dark { color: var(--brand-dark); opacity: 0.55; }

        .au-section-title {
          font-family: var(--font-display);
          font-size: clamp(30px, 3.5vw, 48px);
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.1;
          margin: 0 0 20px;
        }
        .au-section-title em { color: var(--brand-accent); font-style: italic; }
        .au-centered { text-align: center; }

        .au-body-text {
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.72;
          color: var(--text-body);
        }
        .au-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--brand-accent);
          color: var(--white);
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 999px;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 800;
          box-shadow: 0 12px 28px rgba(215,181,109,0.30);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .au-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 18px 38px rgba(215,181,109,0.40); }

        .au-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #FFFFFF;
          text-decoration: none;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 800;
          opacity: 0.95;
          transition: opacity 0.2s;
        }
        .au-btn-ghost:hover { opacity: 1; }

        .au-btn-outline-light {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: var(--white);
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 999px;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 700;
          border: 2px solid rgba(255,255,255,0.4);
          transition: border-color 0.2s, background 0.2s;
        }
        .au-btn-outline-light:hover { border-color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.08); }
        .au-btn-lg { padding: 16px 32px; font-size: 15px; }

        .au-img-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #0D8182 0%, #0D8182 55%, #0D8182 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: rgba(255,255,255,0.72);
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 600;
          border-radius: inherit;
        }
        .au-img-hint { font-size: 11px; font-weight: 400; opacity: 0.6; }

        /*  HERO  */
        .au-hero {
          position: relative;
          background: #0D8182;
          min-height: 580px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .au-hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 12% 18%, rgba(215, 181, 109, 0.16), transparent 26%),
            radial-gradient(circle at 88% 16%, rgba(255, 255, 255, 0.12), transparent 24%),
            linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px);
          background-size: auto, auto, 34px 34px, 34px 34px;
          opacity: 1;
        }
        .au-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(13,129,130,0.96) 0%, rgba(13,129,130,0.88) 52%, rgba(13,129,130,0.76) 100%);
        }

        @media (max-width: 1200px) {
          .au-hero-title { font-size: clamp(32px, 3.6vw, 44px); }
          .au-hero-layout { grid-template-columns: minmax(0, 1fr) minmax(350px, 400px); column-gap: 42px; }
        }

        .au-hero-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: none;
          margin: 0;
          padding: 72px clamp(32px, 6vw, 110px) 80px;
          flex: 1;
          display: flex;
          align-items: center;
        }
        .au-hero-layout {
          width: 100%;
          display: grid;
          grid-template-columns: minmax(500px, 720px) minmax(380px, 440px);
          justify-content: space-between;
          align-items: center;
          column-gap: 70px;
        }
        .au-hero-copy {
          width: 100%;
          max-width: 720px;
          justify-self: start;
          position: relative;
          z-index: 3;
        }
        .au-hero-copy .au-eyebrow { color: #d7b56d; }
        .au-hero-title {
          max-width: 720px;
          margin: 0 0 20px;
          color: #FFFFFF;
          font-family: var(--font-display);
          font-size: clamp(34px, 3.2vw, 50px);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.025em;
          text-shadow: none;
        }
        .au-hero-title em { color: #d7b56d; font-style: italic; font-weight: 400; }
        .au-hero-sub {
          max-width: 570px;
          margin: 0 0 30px;
          color: rgba(255,255,255,0.88);
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.72;
          text-shadow: none;
        }
        .au-hero-actions { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
        .au-care-monitor {
          width: 100%;
          max-width: 440px;
          justify-self: end;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 24px;
          background: rgba(3, 59, 64, 0.56);
          box-shadow: 0 30px 80px rgba(0,0,0,0.3);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }
        .au-hero-video-wrap {
          width: 100%;
          max-width: 600px;
          height: 460px;
          justify-self: end;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 24px;
          background: rgba(3, 59, 64, 0.38);
          box-shadow: 0 30px 80px rgba(0,0,0,0.3);
        }
        .au-hero-video {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
        }

        .au-hero-stat-row {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          border-top: 1px solid rgba(13,129,130,0.11);
          background: rgba(4, 75, 81, 0.22);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }
        .au-hero-stat {
          padding: 24px 16px;
          text-align: center;
          border-right: 1px solid rgba(13,129,130,0.11);
        }
        .au-hero-stat:last-child { border-right: none; }
        .au-hero-stat-number {
          display: block;
          font-family: var(--font-body);
          font-size: 28px;
          font-weight: 900;
          color: #0D8182;
          line-height: 1;
          margin-bottom: 6px;
        }
        .au-hero-stat-label {
          font-family: var(--font-body);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: rgba(4,75,81,0.62);
        }

        /*  FOUNDERS  */
        .au-founders { background: var(--brand-primary-light); }
        .au-founders-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 72px; align-items: center; }
        .au-founders-image-wrap { position: relative; }
        .au-founders-image-placeholder { border-radius: 20px; overflow: hidden; height: 480px; box-shadow: 0 32px 80px rgba(13,129,130,0.18); background: #fff; }
        .au-founders-image { width: 100%; height: 100%; display: block; object-fit: cover; object-position: center top; }
        .au-founders-badge {
          position: absolute;
          bottom: -20px;
          right: -20px;
          background: var(--brand-accent);
          border-radius: 14px;
          padding: 18px 24px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          box-shadow: 0 16px 40px rgba(215,181,109,0.35);
        }
        .au-badge-year { font-family: var(--font-display); font-size: 22px; color: var(--white); font-weight: 400; }
        .au-badge-loc { font-family: var(--font-body); font-size: 11px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; color: rgba(255,255,255,0.85); }
        .au-founders-text { padding-bottom: 24px; }
        .au-founders-quote {
          font-family: var(--font-display);
          font-size: clamp(18px, 2vw, 24px);
          font-style: italic;
          color: var(--text-primary);
          line-height: 1.5;
          border-left: 3px solid var(--brand-accent);
          padding-left: 24px;
          margin: 28px 0 12px;
        }
        .au-founders-attr { font-family: var(--font-body); font-size: 13px; font-weight: 700; color: var(--brand-accent); margin: 0 0 6px; padding-left: 24px; }

        /*  VISION MISSION  */
        .au-vm {
          position: relative;
          overflow: hidden;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }
        .au-vm-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(13,129,130,0.94) 0%, rgba(13,129,130,0.86) 52%, rgba(13,129,130,0.78) 100%);
          pointer-events: none;
        }
        .au-vm-content { position: relative; z-index: 2; }
        .au-vm .au-section-title { color: #ffffff; }
        .au-vm .au-eyebrow { color: #d7b56d; }
        .au-vm-header { text-align: center; margin-bottom: 52px; }
        .au-vm-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 48px; }
        .au-vm-card {
          border-radius: 20px;
          padding: 40px 36px;
          border: 1px solid var(--border);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .au-vm-card:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(13,129,130,0.10); }
        .au-vm-card--vision { background: rgba(4,75,81,0.88); border: 1px solid rgba(255,255,255,0.14); backdrop-filter: blur(12px); }
        .au-vm-card--mission { background: rgba(255,255,255,0.92); border: 1px solid rgba(255,255,255,0.35); backdrop-filter: blur(12px); }

        .au-vm-image-wrap {
          margin-top: 30px;
          width: 100%;
          height: 280px;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.18);
          box-shadow: 0 22px 54px rgba(0,0,0,0.20);
          background: rgba(255,255,255,0.08);
        }
        .au-vm-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .au-vm-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
        .au-vm-card--vision .au-vm-icon { background: rgba(255,255,255,0.12); color: var(--brand-accent); }
        .au-vm-card--mission .au-vm-icon { background: rgba(215,181,109,0.18); color: var(--brand-accent); }
        .au-vm-label { font-family: var(--font-body); font-size: 10px; font-weight: 800; letter-spacing: 1.8px; text-transform: uppercase; margin-bottom: 10px; }
        .au-vm-card--vision .au-vm-label { color: rgba(255,255,255,0.55); }
        .au-vm-card--mission .au-vm-label { color: var(--brand-accent); }
        .au-vm-heading { font-family: var(--font-display); font-size: clamp(20px, 2.2vw, 26px); font-weight: 400; line-height: 1.25; margin: 0 0 14px; }
        .au-vm-card--vision .au-vm-heading { color: var(--white); }
        .au-vm-card--mission .au-vm-heading { color: var(--text-primary); }
        .au-vm-body { font-family: var(--font-body); font-size: 14px; line-height: 1.7; }
        .au-vm-card--vision .au-vm-body { color: rgba(255,255,255,0.75); }
        .au-vm-card--mission .au-vm-body { color: var(--text-body); }
        .au-vm-mission-list { display: flex; flex-direction: column; gap: 18px; }
        .au-vm-mission-item { display: flex; gap: 16px; align-items: flex-start; }
        .au-vm-mission-number { font-family: var(--font-display); font-size: 26px; color: var(--brand-accent); font-weight: 400; line-height: 1; flex-shrink: 0; }

        .au-values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .au-value-card {
          background: rgba(255,255,255,0.91);
          border-radius: 16px;
          padding: 28px 24px;
          border: 1px solid rgba(255,255,255,0.32);
          backdrop-filter: blur(10px);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .au-value-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(4,75,81,0.08); }
        .au-value-icon { width: 44px; height: 44px; border-radius: 10px; background: var(--brand-accent-pale); color: var(--brand-accent); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
        .au-value-title { font-family: var(--font-body); font-size: 15px; font-weight: 800; color: var(--text-primary); margin: 0 0 10px; }
        .au-value-desc { font-family: var(--font-body); font-size: 13px; line-height: 1.7; color: var(--text-body); margin: 0; }

        /* 
           INTERACTIVE HOSPITAL STATISTICS
         */

        .au-statistics-section {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(circle at 12% 18%, rgba(215,181,109,0.11), transparent 24%),
            radial-gradient(circle at 88% 80%, rgba(8,115,124,0.20), transparent 28%),
            linear-gradient(135deg, #0D8182 0%, #0D8182 48%, #0D8182 100%);
        }
        .au-statistics-pattern {
          position: absolute; inset: 0; pointer-events: none; opacity: .42;
          background: linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
          background-size: 32px 32px;
        }
        .au-statistics-inner { position: relative; z-index: 2; }
        .au-statistics-header { max-width: 760px; margin: 0 auto 64px; text-align: center; }
        .au-statistics-section .au-eyebrow { color: var(--brand-accent); }
        .au-statistics-section .au-section-title { color: #fff; }
        .au-statistics-intro { max-width: 650px; margin: 16px auto 0; color: rgba(255,255,255,.68); font-family: var(--font-body); font-size: 15px; line-height: 1.75; }

        .au-stats-split-layout { display: grid; grid-template-columns: minmax(350px,.88fr) minmax(0,1.12fr); gap: clamp(42px,6vw,80px); align-items: start; }
        .au-stats-list { position: relative; display: grid; max-height: 720px; overflow-y: auto; padding-right: 10px; scrollbar-width: thin; scrollbar-color: rgba(215,181,109,.55) rgba(255,255,255,.06); }
        .au-stats-list-line { position: absolute; top: 28px; bottom: 28px; left: 12px; width: 1px; background: linear-gradient(180deg,rgba(255,255,255,.08),rgba(215,181,109,.55),rgba(8,115,124,.45)); }
        .au-stats-list-item { position: relative; width: 100%; padding: 0 0 0 48px; border: 0; background: transparent; text-align: left; cursor: pointer; font-family: var(--font-body); }
        .au-stats-list-marker { position: absolute; top: 26px; left: 0; z-index: 2; width: 25px; height: 25px; border: 7px solid #0d2c27; border-radius: 50%; display: grid; place-items: center; background: #54716c; box-shadow: 0 0 0 1px rgba(255,255,255,.16); transition: .25s ease; }
        .au-stats-list-marker span { width: 5px; height: 5px; border-radius: 50%; background: #fff; }
        .au-stats-list-item.active .au-stats-list-marker { background: var(--brand-accent); box-shadow: 0 0 0 6px rgba(215,181,109,.14),0 10px 25px rgba(215,181,109,.3); transform: scale(1.08); }
        .au-stats-list-content { display: block; padding: 20px 24px; border: 1px solid transparent; border-radius: 18px; transition: .25s ease; }
        .au-stats-list-item:hover .au-stats-list-content { background: rgba(255,255,255,.045); }
        .au-stats-list-item.active .au-stats-list-content { border-color: rgba(215,181,109,.3); background: linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.055)); box-shadow: 0 22px 55px rgba(0,0,0,.24); transform: translateX(5px); }
        .au-stats-list-meta { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 7px; color: rgba(255,255,255,.38); font-size: 9px; font-weight: 900; letter-spacing: 1.4px; }
        .au-stats-list-meta strong { color: var(--brand-accent); font-size: 13px; letter-spacing: .5px; }
        .au-stats-list-label { display: block; color: rgba(255,255,255,.88); font-family: var(--font-display); font-size: 21px; line-height: 1.2; }
        .au-stats-list-desc { display: block; max-height: 0; margin-top: 0; overflow: hidden; opacity: 0; color: rgba(255,255,255,.65); font-size: 12px; line-height: 1.65; transition: max-height .4s ease, opacity .3s ease, margin-top .3s ease; }
        .au-stats-list-item.active .au-stats-list-desc { max-height: 110px; margin-top: 10px; opacity: 1; }

        .au-stats-preview { position: sticky; top: 120px; overflow: hidden; border: 1px solid rgba(255,255,255,.13); border-radius: 25px; background: rgba(255,255,255,.06); box-shadow: 0 30px 80px rgba(0,0,0,.28); }
        .au-stats-preview-image { position: relative; min-height: 410px; overflow: hidden; background: #075f60; animation: auStatsImageIn .45s ease; }
        .au-stats-preview-photo { position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: cover; }
        .au-stats-preview-overlay { position: absolute; inset: 0; background: linear-gradient(180deg,rgba(5,25,22,.12),rgba(5,25,22,.78)); }
        .au-stats-preview-top { position: absolute; top: 22px; right: 22px; left: 22px; display: flex; justify-content: space-between; color: rgba(255,255,255,.78); font-family: var(--font-body); font-size: 10px; font-weight: 800; letter-spacing: 1.3px; text-transform: uppercase; }
        .au-stats-preview-value { position: absolute; right: 26px; bottom: 26px; left: 26px; padding: 22px 24px; border: 1px solid rgba(255,255,255,.16); border-radius: 18px; background: rgba(8,35,31,.68); backdrop-filter: blur(14px); }
        .au-stats-preview-value strong { display: block; color: #fff; font-family: var(--font-display); font-size: clamp(40px,5vw,66px); font-weight: 400; line-height: 1; }
        .au-stats-preview-value span { display: block; margin-top: 8px; color: var(--brand-accent); font-family: var(--font-body); font-size: 10px; font-weight: 900; letter-spacing: 1.4px; text-transform: uppercase; }
        .au-stats-preview-body { padding: 28px 30px 30px; }
        .au-stats-preview-progress { display: flex; justify-content: space-between; color: rgba(255,255,255,.48); font-family: var(--font-body); font-size: 9px; font-weight: 900; letter-spacing: 1.3px; text-transform: uppercase; }
        .au-stats-progress-track { height: 2px; margin: 12px 0 24px; overflow: hidden; background: rgba(255,255,255,.10); }
        .au-stats-progress-track span { display: block; height: 100%; background: var(--brand-accent); transition: width .35s ease; }
        .au-stats-preview-body h3 { margin: 0 0 12px; color: #fff; font-family: var(--font-display); font-size: 29px; font-weight: 400; line-height: 1.18; }
        .au-stats-preview-body p { margin: 0; color: rgba(255,255,255,.68); font-family: var(--font-body); font-size: 13px; line-height: 1.75; }
        .au-stats-preview-footer { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 26px; }
        .au-stats-preview-dots { display: flex; flex-wrap: wrap; gap: 7px; }
        .au-stats-preview-dots button { width: 7px; height: 7px; padding: 0; border: 0; border-radius: 50%; background: rgba(255,255,255,.25); cursor: pointer; }
        .au-stats-preview-dots button.active { width: 22px; border-radius: 999px; background: var(--brand-accent); }
        .au-stats-navigation { display: flex; gap: 9px; }
        .au-stats-navigation button { padding: 9px 13px; border: 1px solid rgba(255,255,255,.14); border-radius: 999px; background: rgba(255,255,255,.06); color: rgba(255,255,255,.78); font-family: var(--font-body); font-size: 10px; font-weight: 800; cursor: pointer; }
        .au-stats-navigation button:hover { border-color: rgba(215,181,109,.4); color: #fff; }
        @keyframes auStatsImageIn { from { opacity: .55; transform: scale(1.025); } to { opacity: 1; transform: scale(1); } }

        @media (max-width: 980px) {
          .au-stats-split-layout { grid-template-columns: 1fr; }
          .au-stats-list { max-height: none; overflow: visible; }
          .au-stats-preview { position: relative; top: auto; }
        }
        @media (max-width: 640px) {
          .au-why-image-placeholder {
            height: 380px;
            border-radius: 20px;
          }

          .au-why-image {
            object-position: center;
          }

          .au-statistics-header { margin-bottom: 38px; }
          .au-stats-list-item { padding-left: 40px; }
          .au-stats-list-content { padding: 17px 18px; }
          .au-stats-list-label { font-size: 19px; }
          .au-stats-preview-image { min-height: 330px; }
          .au-stats-preview-body { padding: 24px 22px; }
          .au-stats-preview-footer { align-items: flex-end; }
          .au-stats-navigation { flex-direction: column; }
        }

        /*  LEADERSHIP  */
        .au-leadership { background: var(--white); }
        .au-leader-tabs { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 36px; justify-content: center; }
        .au-leader-tab {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--off-white);
          border: 2px solid transparent;
          border-radius: 14px;
          padding: 12px 18px;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          font-family: var(--font-body);
        }
        .au-leader-tab.active { border-color: var(--brand-accent); background: var(--white); box-shadow: 0 8px 24px rgba(215,181,109,0.15); }
        .au-leader-tab-avatar { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-family: var(--font-body); font-size: 13px; font-weight: 800; color: var(--white); flex-shrink: 0; }
        .au-leader-tab-meta { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
        .au-leader-tab-name { font-size: 13px; font-weight: 700; color: var(--text-primary); }
        .au-leader-tab-role { font-size: 11px; color: var(--text-muted); }

        .au-leader-panel {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 56px;
          align-items: start;
          max-width: 1050px;
          margin: 40px auto 0;
          padding: 56px;
          border-radius: 34px;
          background: linear-gradient(135deg, #0D8182 0%, #0D8182 100%);
          box-shadow: 0 28px 80px rgba(13,129,130,0.22);
          color: var(--white);
        }
        .au-leader-avatar-lg {
          min-height: 380px;
          border-radius: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: sticky;
          top: 110px;
          overflow: hidden;
          font-family: var(--font-display);
          background-size: cover;
          background-position: center top;
          background-repeat: no-repeat;
        }
        .au-leader-avatar-lg::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(4,75,81,0.02) 0%, rgba(4,75,81,0.16) 100%);
          pointer-events: none;
        }
        .au-leader-avatar-lg span {
          font-family: var(--font-display);
          font-size: 58px;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.78);
        }
        .au-leader-avatar-note {
          position: absolute;
          bottom: 24px;
          left: 0;
          right: 0;
          text-align: center;
          font-family: var(--font-body);
          font-size: 12px;
          color: rgba(255, 255, 255, 0.45);
        }
        .au-leader-detail { max-width: 680px; }
        .au-leader-credentials {
          margin: 0 0 12px;
          color: #d7b56d;
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          line-height: 1.6;
        }
        .au-leader-name {
          margin: 0 0 14px;
          color: #ffffff;
          font-family: var(--font-display);
          font-size: clamp(32px, 3vw, 44px);
          font-weight: 400;
          line-height: 1.1;
        }
        .au-leader-role-badge {
          display: inline-flex;
          margin: 0 0 26px;
          padding: 9px 18px;
          border-radius: 999px;
          background: rgba(215, 181, 109, 0.18);
          color: #d7b56d;
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 800;
        }
        .au-leader-bio-list { display: grid; gap: 14px; }
        .au-leader-bio {
          margin: 0;
          color: rgba(255, 255, 255, 0.86);
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.78;
          max-width: none;
        }
        .au-leader-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 28px;
        }
        .au-leader-highlight {
          padding: 9px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: rgba(255, 255, 255, 0.82);
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 700;
        }

        /*  WHY  */
        .au-why { background: var(--white); }
        .au-why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; }
        .au-why-list { list-style: none; padding: 0; margin: 24px 0 0; display: flex; flex-direction: column; gap: 14px; }
        .au-why-item { display: flex; align-items: flex-start; gap: 10px; font-family: var(--font-body); font-size: 14.5px; line-height: 1.6; color: var(--text-body); }
        .au-why-arrow { color: var(--brand-accent); flex-shrink: 0; margin-top: 3px; }
        .au-why-image-wrap { position: relative; }
        .au-why-image-placeholder { border-radius: 20px; overflow: hidden; height: 480px; box-shadow: 0 32px 80px rgba(13,129,130,0.14); }
        .au-why-image-placeholder {
          width: 100%;
          height: 500px;
          overflow: hidden;
          border-radius: 24px;
          background: #E8F5F3;
          box-shadow: 0 28px 70px rgba(13,129,130,0.18);
        }

        .au-why-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 320ms ease;
        }

        .au-why-image-wrap:hover .au-why-image {
          transform: scale(1.015);
        }

        .au-why-floating-card { position: absolute; bottom: -24px; left: -24px; background: var(--brand-accent); border-radius: 16px; padding: 22px 28px; box-shadow: 0 16px 40px rgba(215,181,109,0.35); }
        .au-wfc-number { font-family: var(--font-body); font-size: 36px; font-weight: 900; color: var(--white); line-height: 1; margin-bottom: 6px; }
        .au-wfc-label { font-family: var(--font-body); font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.85); }



        /* 
           ENHANCED CTA SECTION
         */

        .au-cta-v2 {
          position: relative;
          overflow: hidden;
          min-height: 560px;
          display: flex;
          align-items: center;
          padding: 110px 24px;
          background: #0D8182;
          font-family: var(--font-body);
        }

        .au-cta-v2-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .au-cta-v2-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          filter: grayscale(16%) saturate(0.9);
          transform: scale(1.03);
        }

        .au-cta-v2-bg-overlay {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              circle at 12% 20%,
              rgba(215, 181, 109, 0.16),
              transparent 28%
            ),
            radial-gradient(
              circle at 86% 82%,
              rgba(255, 255, 255, 0.08),
              transparent 32%
            ),
            linear-gradient(
              90deg,
              rgba(3, 59, 64, 0.98) 0%,
              rgba(6, 96, 104, 0.94) 44%,
              rgba(6, 96, 104, 0.78) 68%,
              rgba(3, 59, 64, 0.62) 100%
            );
        }

        .au-cta-v2-orb {
          position: absolute;
          z-index: 1;
          border-radius: 50%;
          pointer-events: none;
        }

        .au-cta-v2-orb-1 {
          top: -140px;
          right: -110px;
          width: 360px;
          height: 360px;
          border: 1px solid rgba(255, 255, 255, 0.14);
        }

        .au-cta-v2-orb-2 {
          bottom: -160px;
          left: -130px;
          width: 420px;
          height: 420px;
          background:
            radial-gradient(
              circle,
              rgba(215, 181, 109, 0.12),
              transparent 68%
            );
          filter: blur(6px);
        }

        .au-cta-v2-inner {
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .au-cta-v2-header {
          max-width: 760px;
        }

        .au-cta-eyebrow {
          color: #d7b56d !important;
        }

        .au-cta-v2-title {
          margin: 0;
          color: #ffffff;
          font-family: var(--font-display);
          font-size: clamp(40px, 5.6vw, 72px);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -0.04em;
        }

        .au-cta-v2-title em {
          color: #d7b56d;
          font-style: italic;
          font-weight: 400;
        }

        .au-cta-v2-sub {
          max-width: 640px;
          margin: 22px 0 0;
          color: rgba(255, 255, 255, 0.84);
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.75;
        }

        .au-cta-v2-actions {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 34px;
        }

        .au-cta-primary-btn,
        .au-cta-secondary-btn,
        .au-cta-call-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 52px;
          padding: 0 24px;
          border-radius: 999px;
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          transition:
            transform 220ms ease,
            background 220ms ease,
            border-color 220ms ease,
            color 220ms ease,
            box-shadow 220ms ease;
        }

        .au-cta-primary-btn {
          background: #d7b56d;
          color: #ffffff;
          box-shadow: 0 14px 32px rgba(215, 181, 109, 0.28);
        }

        .au-cta-primary-btn:hover {
          transform: translateY(-3px);
          background: #c9a45d;
          box-shadow: 0 18px 42px rgba(215, 181, 109, 0.38);
        }

        .au-cta-secondary-btn,
        .au-cta-call-btn {
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .au-cta-secondary-btn:hover,
        .au-cta-call-btn:hover {
          transform: translateY(-3px);
          border-color: rgba(255, 255, 255, 0.48);
          background: rgba(255, 255, 255, 0.14);
        }

        .au-cta-v2-trust {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-top: 56px;
          max-width: 940px;
        }

        .au-cta-v2-trust-item {
          display: flex;
          align-items: center;
          gap: 9px;
          min-height: 54px;
          padding: 14px 16px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.9);
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 700;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .au-cta-v2-trust-item svg {
          color: #d7b56d;
          flex: 0 0 auto;
        }

        @media (max-width: 768px) {
          .au-cta-v2 {
            min-height: auto;
            padding: 78px 18px;
          }

          .au-cta-v2-bg-overlay {
            background:
              linear-gradient(
                180deg,
                rgba(3, 59, 64, 0.96) 0%,
                rgba(6, 96, 104, 0.9) 48%,
                rgba(3, 59, 64, 0.94) 100%
              );
          }

          .au-cta-v2-title {
            font-size: clamp(34px, 10vw, 48px);
          }

          .au-cta-v2-sub {
            font-size: 14px;
          }

          .au-cta-v2-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .au-cta-primary-btn,
          .au-cta-secondary-btn,
          .au-cta-call-btn {
            width: 100%;
          }

          .au-cta-v2-trust {
            grid-template-columns: 1fr;
            margin-top: 36px;
          }
        }

        /*  Interactive Healthcare Monitor  */
        .au-monitor-top {
          min-height: 52px;
          padding: 0 20px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          color: rgba(255,255,255,0.74);
          font-family: var(--font-body);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.1px;
          text-transform: uppercase;
        }
        .au-monitor-top > div { display: flex; align-items: center; gap: 8px; }
        .au-monitor-status-dot, .au-monitor-footer-dot {
          width: 7px;
          height: 7px;
          flex: 0 0 auto;
          border-radius: 50%;
          background: #65D9B5;
          box-shadow: 0 0 0 5px rgba(101,217,181,0.1);
          animation: auStatusPulse 1.8s ease-in-out infinite;
        }
        .au-monitor-display { padding: 23px 21px 20px; }
        .au-monitor-display-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; }
        .au-monitor-display-heading span, .au-monitor-selected span {
          display: block;
          margin-bottom: 5px;
          color: rgba(255,255,255,0.47);
          font-family: var(--font-body);
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }
        .au-monitor-display-heading strong { display: block; color: #FFFFFF; font-family: var(--font-display); font-size: 22px; font-weight: 400; line-height: 1.2; }
        .au-monitor-activity-icon { width: 43px; height: 43px; flex: 0 0 auto; border-radius: 13px; display: grid; place-items: center; background: rgba(215,181,109,0.14); color: var(--brand-accent); }
        .au-ecg-wrap {
          position: relative;
          height: 105px;
          margin: 18px 0;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 15px;
          background: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px), rgba(255,255,255,0.025);
          background-size: 20px 20px;
        }
        .au-ecg-svg { width: 200%; height: 100%; animation: auEcgMove 4.5s linear infinite; }
        .au-ecg-grid-line { fill: none; stroke: rgba(255,255,255,0.06); stroke-width: 1; }
        .au-ecg-line { fill: none; stroke: #d7b56d; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 0 5px rgba(215,181,109,0.48)); }
        .au-ecg-pulse-dot {
          position: absolute;
          top: 50%;
          right: 19px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #d7b56d;
          box-shadow: 0 0 0 6px rgba(215,181,109,0.12), 0 0 16px rgba(215,181,109,0.7);
          transform: translateY(-50%);
        }
        .au-monitor-selected {
          min-height: 90px;
          padding: 15px;
          border-radius: 15px;
          display: grid;
          grid-template-columns: 43px minmax(0,1fr);
          align-items: start;
          gap: 13px;
          background: rgba(255,255,255,0.055);
        }
        .au-monitor-selected-icon { width: 43px; height: 43px; border-radius: 13px; display: grid; place-items: center; background: var(--brand-accent); color: #FFFFFF; }
        .au-monitor-selected strong { display: block; color: #FFFFFF; font-family: var(--font-body); font-size: 13px; }
        .au-monitor-selected p { margin: 5px 0 0; color: rgba(255,255,255,0.62); font-family: var(--font-body); font-size: 10px; line-height: 1.55; }
        .au-care-options { padding: 0 20px 20px; display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 9px; }
        .au-care-option {
          min-height: 52px;
          padding: 8px 11px;
          border: 1px solid rgba(255,255,255,0.11);
          border-radius: 13px;
          display: flex;
          align-items: center;
          gap: 9px;
          background: rgba(255,255,255,0.045);
          color: rgba(255,255,255,0.7);
          cursor: pointer;
          font-family: var(--font-body);
          font-size: 10px;
          font-weight: 800;
          text-align: left;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .au-care-option:hover { transform: translateY(-2px); border-color: rgba(215,181,109,0.42); color: #FFFFFF; }
        .au-care-option.active { border-color: var(--brand-accent); background: rgba(215,181,109,0.13); color: #FFFFFF; }
        .au-care-option-icon { width: 31px; height: 31px; flex: 0 0 auto; border-radius: 9px; display: grid; place-items: center; background: rgba(255,255,255,0.08); color: var(--brand-accent); }
        .au-care-option.active .au-care-option-icon { background: var(--brand-accent); color: #FFFFFF; }
        .au-monitor-footer {
          min-height: 54px;
          padding: 0 20px;
          border-top: 1px solid rgba(255,255,255,0.09);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }
        .au-monitor-footer > span { display: flex; align-items: center; gap: 8px; color: rgba(255,255,255,0.5); font-family: var(--font-body); font-size: 9px; font-weight: 700; }
        .au-monitor-footer a { display: inline-flex; align-items: center; gap: 6px; color: var(--brand-accent); text-decoration: none; font-family: var(--font-body); font-size: 10px; font-weight: 900; }

        /*  ANIMATIONS  */
        @keyframes auEcgMove { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes auStatusPulse {
          0%, 100% { opacity: 0.65; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        /*  RESPONSIVE  */
        @media (max-width: 1024px) {
          .au-founders-grid, .au-why-grid { grid-template-columns: 1fr; gap: 48px; }
          .au-founders-image-wrap { order: -1; }
          .au-why-image-wrap { order: -1; }
          .au-values-grid { grid-template-columns: repeat(2, 1fr); }
          .au-accred-v2-grid { grid-template-columns: repeat(2, 1fr); }
          .au-leader-panel { grid-template-columns: 1fr; gap: 32px; }
          .au-leader-avatar-lg { min-height: 260px; position: relative; top: auto; }
          .au-leader-detail { max-width: none; }
          .au-accred-nabh-banner { flex-direction: column; align-items: flex-start; }
          .au-accred-nabh-right { align-self: flex-start; }
          .au-cta-v2-options { grid-template-columns: 1fr; max-width: 480px; }
        }

        @media (max-width: 768px) {
          :root { --section-pad: 64px 20px; }
          .au-hero-stat-row { grid-template-columns: repeat(3, 1fr); }
          .au-hero-stat { min-height: 96px; padding: 18px 8px; }
          .au-hero-stat-number { font-size: 24px; }
          .au-hero-stat-label { font-size: 9px; letter-spacing: 1px; }
          .au-vm-grid { grid-template-columns: 1fr; }
          .au-leader-tabs { flex-direction: column; }
          .au-leader-panel { padding: 32px 24px; }
          .au-accred-trust-strip { flex-direction: column; }
          .au-accred-trust-item { border-right: none; border-bottom: 1px solid rgba(6,96,104,0.12); }
          .au-accred-trust-item:last-child { border-bottom: none; }
          .au-cta-v2 { padding: 72px 20px; }
          .au-accred-nabh-banner { padding: 28px 24px; }
          .au-accred-nabh-right { flex-direction: row; gap: 20px; }
          .au-vm { background-attachment: scroll; }
        }

        @media (max-width: 480px) {
          .au-hero-stat-row { grid-template-columns: repeat(2, 1fr); }
          .au-values-grid { grid-template-columns: 1fr; }
          .au-accred-v2-grid { grid-template-columns: 1fr; }
          .au-hero-actions { flex-direction: column; align-items: flex-start; }
          .au-cta-v2-trust { gap: 14px; }
        }
          /* 
   ABOUT HERO  MOBILE FIX
 */

@media (max-width: 900px) {
  .au-hero {
    min-height: auto;
  }

  .au-hero-inner {
    width: 100%;
    max-width: 100%;
    padding: 54px 24px 48px;
    align-items: flex-start;
  }

  .au-hero-layout {
    width: 100%;
    grid-template-columns: minmax(0, 1fr);
    gap: 34px;
  }

  .au-hero-copy {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .au-care-monitor {
    width: 100%;
    max-width: 100%;
    justify-self: stretch;
  }
}

@media (max-width: 600px) {
  .au-hero-inner {
    padding:
      42px
      20px
      40px;
  }

  /* Hide large interactive monitor on mobile */
  .au-care-monitor {
    display: none;
  }

  .au-hero-copy .au-eyebrow {
    margin-bottom: 16px;
    font-size: 9px;
    letter-spacing: 1.2px;
  }

  .au-hero-title {
    width: 100%;
    max-width: 100%;
    margin-bottom: 20px;
    font-size: clamp(29px, 8.8vw, 36px);
    line-height: 1.08;
    letter-spacing: -0.02em;
    overflow-wrap: normal;
    word-break: normal;
  }

  /* Prevent the manual desktop line break */
  .au-hero-title br {
    display: none;
  }

  .au-hero-sub {
    width: 100%;
    max-width: 100%;
    margin-bottom: 26px;
    font-size: 14px;
    line-height: 1.65;
  }

  .au-hero-actions {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  .au-hero-actions .au-btn-primary {
    width: 100%;
    min-height: 50px;
    padding: 13px 20px;
    justify-content: center;
    text-align: center;
  }

  .au-hero-actions .au-btn-ghost {
    width: 100%;
    justify-content: flex-start;
    font-size: 14px;
  }

  .au-hero-stat-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .au-hero-stat {
    min-height: 88px;
    padding: 18px 8px;
  }

  .au-hero-stat-number {
    font-size: 23px;
  }

  .au-hero-stat-label {
    font-size: 8px;
    letter-spacing: 0.8px;
  }
}

@media (max-width: 380px) {
  .au-hero-inner {
    padding-left: 16px;
    padding-right: 16px;
  }

  .au-hero-title {
    font-size: 28px;
  }
}

        @media (max-width: 768px) {
          .au-vm-image-wrap {
            height: 220px;
            margin-top: 24px;
          }
        }

/* 
   FINAL RESPONSIVE + VISIBILITY OVERRIDES
   Desktop / Mac / Windows / iPad / iPhone
 */

* {
  box-sizing: border-box;
}

.au-hero,
.au-section,
.au-cta-v2 {
  width: 100%;
  max-width: 100%;
}

.au-container {
  width: 100%;
}

/* Hero stats visibility fix */
.au-hero-stat-row {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  background: #0D8182;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.au-hero-stat {
  min-width: 0;
  padding: 25px 12px;
  text-align: center;
  border-right: 1px solid rgba(255, 255, 255, 0.16);
}

.au-hero-stat:last-child {
  border-right: none;
}

.au-hero-stat-number {
  display: block;
  margin-bottom: 8px;
  color: #d7b56d;
  font-family: var(--font-body);
  font-size: clamp(23px, 2vw, 31px);
  font-weight: 900;
  line-height: 1;
}

.au-hero-stat-label {
  display: block;
  color: rgba(255, 255, 255, 0.9);
  font-family: var(--font-body);
  font-size: clamp(8px, 0.72vw, 10px);
  font-weight: 850;
  line-height: 1.35;
  letter-spacing: 1.05px;
  text-transform: uppercase;
}

/* Leadership image fix */
.au-leader-avatar-lg {
  position: sticky;
  top: 110px;
  min-height: 380px;
  aspect-ratio: 4 / 5;
  border-radius: 28px;
  overflow: hidden;
  background-color: #0D8182;
}

.au-leader-image {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  min-height: 100%;
  display: block;
  object-fit: cover;
  object-position: center top;
}

.au-leader-avatar-lg::after {
  z-index: 2;
}

/* Large desktop / Mac external monitors */
@media (min-width: 1440px) {
  .au-container {
    max-width: 1280px;
  }

  .au-hero-inner {
    padding-left: clamp(80px, 8vw, 150px);
    padding-right: clamp(80px, 8vw, 150px);
  }

  .au-hero-layout {
    grid-template-columns: minmax(560px, 760px) minmax(400px, 460px);
  }
}

/* Standard laptop / Windows / MacBook */
@media (max-width: 1280px) {
  .au-hero-inner {
    padding-left: 52px;
    padding-right: 52px;
  }

  .au-hero-layout {
    grid-template-columns: minmax(0, 1.1fr) minmax(350px, 0.72fr);
    column-gap: 42px;
  }

  .au-leader-panel {
    grid-template-columns: 310px 1fr;
    gap: 42px;
    padding: 44px;
  }
}

/* iPad landscape / small laptop */
@media (max-width: 1100px) {
  .au-hero-inner {
    padding: 64px 34px 66px;
  }

  .au-hero-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 34px;
  }

  .au-care-monitor {
    max-width: 560px;
    justify-self: start;
  }

  .au-founders-grid,
  .au-why-grid {
    grid-template-columns: 1fr;
    gap: 46px;
  }

  .au-vm-grid,
  .au-stats-split-layout {
    grid-template-columns: 1fr;
  }

  .au-stats-preview {
    position: relative;
    top: auto;
  }

  .au-hero-video-wrap {
    width: 100%;
    max-width: 560px;
    height: 360px;
    justify-self: start;
  }
}

/* iPad portrait and tablets */
@media (max-width: 900px) {
  :root {
    --section-pad: 72px 22px;
  }

  .au-container {
    padding-left: 22px;
    padding-right: 22px;
  }

  .au-hero {
    min-height: auto;
  }

  .au-hero-inner {
    padding: 58px 24px 52px;
    align-items: flex-start;
  }

  .au-hero-copy,
  .au-hero-title,
  .au-hero-sub {
    max-width: 100%;
  }

  .au-hero-title {
    font-size: clamp(34px, 7vw, 52px);
  }

  .au-care-monitor {
    width: 100%;
    max-width: 100%;
  }

  .au-hero-stat-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .au-leader-panel {
    grid-template-columns: 1fr;
    padding: 34px;
    gap: 30px;
  }

  .au-leader-avatar-lg {
    position: relative;
    top: auto;
    width: 100%;
    max-width: 420px;
    min-height: 420px;
    margin: 0 auto;
  }

  .au-values-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .au-cta-v2-trust {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .au-hero-video-wrap {
    width: 100%;
    max-width: 100%;
    height: 340px;
    justify-self: stretch;
  }
}

/* iPhone / Android mobile */
@media (max-width: 640px) {
  :root {
    --section-pad: 62px 0;
  }

  .au-container {
    padding-left: 18px;
    padding-right: 18px;
  }

  .au-section-title {
    font-size: clamp(30px, 9vw, 39px);
  }

  .au-hero-inner {
    padding: 46px 18px 42px;
  }

  .au-hero-title {
    font-size: clamp(31px, 9vw, 38px);
    line-height: 1.08;
    letter-spacing: -0.025em;
  }

  .au-hero-sub {
    font-size: 14px;
    line-height: 1.68;
  }

  .au-care-monitor {
    display: none;
  }

  .au-hero-actions {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 13px;
  }

  .au-hero-actions .au-btn-primary {
    width: 100%;
    min-height: 48px;
    justify-content: center;
    padding: 12px 18px;
  }

  .au-hero-actions .au-btn-ghost {
    width: 100%;
    justify-content: flex-start;
    font-size: 14px;
  }

  .au-hero-stat-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .au-hero-stat {
    min-height: 86px;
    padding: 18px 8px;
  }

  .au-hero-stat-number {
    font-size: 23px;
  }

  .au-hero-stat-label {
    font-size: 8px;
    letter-spacing: 0.75px;
  }

  .au-founders-image-placeholder {
    height: 360px;
  }

  .au-founders-badge {
    right: 14px;
    bottom: -18px;
    max-width: calc(100% - 28px);
  }

  .au-vm-card,
  .au-leader-panel {
    padding: 26px 20px;
    border-radius: 22px;
  }

  .au-values-grid {
    grid-template-columns: 1fr;
  }

  .au-stats-preview-image {
    min-height: 280px;
  }

  .au-stats-preview-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .au-stats-navigation {
    width: 100%;
    flex-direction: row;
  }

  .au-stats-navigation button {
    flex: 1;
  }

  .au-leader-tabs {
    align-items: stretch;
  }

  .au-leader-tab {
    width: 100%;
  }

  .au-leader-avatar-lg {
    max-width: 100%;
    min-height: 360px;
    aspect-ratio: 4 / 4.8;
  }

  .au-leader-name {
    font-size: 31px;
  }

  .au-leader-bio {
    font-size: 14px;
  }

  .au-leader-highlights {
    gap: 8px;
  }

  .au-leader-highlight {
    font-size: 11px;
  }

  .au-why-image-placeholder {
    height: 360px;
  }

  .au-why-floating-card {
    left: 16px;
    bottom: -20px;
  }

  .au-cta-v2 {
    padding: 74px 0 calc(74px + env(safe-area-inset-bottom));
  }

  .au-cta-v2-trust {
    grid-template-columns: 1fr;
  }
}

/* Very small iPhones */
@media (max-width: 380px) {
  .au-container {
    padding-left: 15px;
    padding-right: 15px;
  }

  .au-hero-title {
    font-size: 29px;
  }

  .au-hero-stat-number {
    font-size: 21px;
  }

  .au-leader-avatar-lg {
    min-height: 320px;
  }
}


/* 
   FINAL HERO CARD POSITION FIX
   Wider card + proper right corner alignment
 */
.au-hero-inner.au-container {
  max-width: none;
  width: 100%;
  padding-left: clamp(42px, 7vw, 140px);
  padding-right: clamp(22px, 3vw, 54px);
}

.au-hero-layout {
  width: 100%;
  grid-template-columns: minmax(520px, 780px) minmax(500px, 560px);
  justify-content: space-between;
  align-items: center;
  column-gap: clamp(42px, 6vw, 110px);
}

.au-hero-copy {
  justify-self: start;
  max-width: 780px;
}

.au-care-monitor {
  width: min(470px, 100%);
  max-width: 470px;
  justify-self: end;
  transform: none;
}

.au-monitor-display {
  padding: 24px 26px 22px;
}

.au-care-options {
  padding: 0 26px 24px;
}

.au-monitor-top,
.au-monitor-footer {
  padding-left: 26px;
  padding-right: 26px;
}

@media (min-width: 1500px) {
  .au-hero-inner.au-container {
    padding-left: clamp(90px, 7vw, 150px);
    padding-right: clamp(24px, 2.8vw, 56px);
  }

  .au-hero-layout {
    grid-template-columns: minmax(560px, 820px) minmax(520px, 580px);
    column-gap: clamp(70px, 8vw, 150px);
  }

  .au-care-monitor {
    width: min(490px, 100%);
    max-width: 490px;
  }
}

@media (max-width: 1280px) {
  .au-hero-inner.au-container {
    padding-left: 52px;
    padding-right: 30px;
  }

  .au-hero-layout {
    grid-template-columns: minmax(0, 1fr) minmax(400px, 440px);
    column-gap: 44px;
  }

  .au-care-monitor {
    width: min(440px, 100%);
    max-width: 440px;
    justify-self: end;
    transform: none;
  }
}

@media (max-width: 1100px) {
  .au-hero-inner.au-container {
    max-width: 100%;
    padding: 64px 34px 66px;
  }

  .au-hero-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 34px;
  }

  .au-care-monitor {
    width: 100%;
    max-width: 560px;
    justify-self: start;
    transform: none;
  }
}

@media (max-width: 900px) {
  .au-hero-inner.au-container {
    padding: 58px 24px 52px;
  }

  .au-care-monitor {
    width: 100%;
    max-width: 100%;
    justify-self: stretch;
  }
}

@media (max-width: 640px) {
  .au-hero-inner.au-container {
    padding: 46px 18px 42px;
  }

  .au-care-monitor {
    display: none;
  }

  .au-hero-video-wrap {
    display: block;
    width: 100%;
    height: 240px;
    border-radius: 18px;
  }
}

      
        .au-leader-profile-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          margin-top: 22px;
          padding: 0 18px;
          border-radius: 999px;
          background: #0D8182;
          color: #FFFFFF;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          box-shadow: 0 14px 30px rgba(13, 129, 130, 0.18);
          transition:
            transform 0.22s ease,
            background 0.22s ease,
            box-shadow 0.22s ease;
        }

        .au-leader-profile-link:hover {
          transform: translateY(-2px);
          background: #0B6667;
          box-shadow: 0 18px 36px rgba(13, 129, 130, 0.24);
        }



/* 
   LEADERSHIP TAB ALIGNMENT FIX
 */
.au-leader-tabs {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
  justify-content: stretch;
}

.au-leader-tab {
  width: 100%;
  min-width: 0;
  min-height: 86px;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  align-items: center;
  justify-content: stretch;
  gap: 14px;
  padding: 14px 16px;
  text-align: left;
}

.au-leader-tab-avatar {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  justify-self: start;
}

.au-leader-tab-meta {
  min-width: 0;
  width: 100%;
  align-items: flex-start;
  justify-content: center;
  text-align: left;
}

.au-leader-tab-name,
.au-leader-tab-role {
  width: 100%;
  display: block;
  text-align: left;
  overflow-wrap: anywhere;
}

.au-leader-tab-name {
  margin-bottom: 3px;
  font-size: 14px;
  line-height: 1.35;
}

.au-leader-tab-role {
  font-size: 11px;
  line-height: 1.45;
}

@media (max-width: 760px) {
  .au-leadership .au-container {
    padding-left: 18px;
    padding-right: 18px;
  }

  .au-leader-tabs {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-bottom: 34px;
  }

  .au-leader-tab {
    min-height: 92px;
    grid-template-columns: 58px minmax(0, 1fr);
    gap: 16px;
    padding: 14px 16px;
    border-radius: 18px;
  }

  .au-leader-tab-avatar {
    width: 58px;
    height: 58px;
    border-radius: 14px;
    font-size: 15px;
  }

  .au-leader-tab-name {
    font-size: 15px;
    line-height: 1.3;
  }

  .au-leader-tab-role {
    margin-top: 2px;
    font-size: 12px;
    line-height: 1.45;
  }
}

@media (max-width: 420px) {
  .au-leadership .au-container {
    padding-left: 16px;
    padding-right: 16px;
  }

  .au-leader-tab {
    min-height: 88px;
    grid-template-columns: 54px minmax(0, 1fr);
    gap: 14px;
    padding: 13px 14px;
  }

  .au-leader-tab-avatar {
    width: 54px;
    height: 54px;
  }

  .au-leader-tab-name {
    font-size: 14px;
  }

  .au-leader-tab-role {
    font-size: 11.5px;
  }
}


/* ===== COMPACT ABOUT PAGE: reduced scrolling on desktop and mobile ===== */
.au-section { padding-top: 68px; padding-bottom: 68px; }
.au-vm-header { margin-bottom: 30px; }
.au-founders-grid { gap: 48px; }
.au-founders-image-placeholder { height: 390px; }
.au-founders-text { padding-bottom: 0; }
.au-vm-grid { margin-bottom: 28px; }
.au-vm-card { padding: 28px 26px; }
.au-vm-image-wrap { height: 210px; margin-top: 20px; }
.au-vm-mission-list { gap: 11px; }
.au-values-grid { gap: 12px; }
.au-value-card { padding: 20px 18px; }
.au-statistics-section, .au-leadership, .au-why { padding-top: 64px; padding-bottom: 64px; }
.au-statistics-header { margin-bottom: 28px; }
.au-stats-list-item { min-height: 76px; padding-top: 12px; padding-bottom: 12px; }
.au-stats-list-desc { display: none; }
.au-leader-panel { padding: 28px; }
.au-leader-avatar-lg { min-height: 360px; }
.au-leader-bio-list { gap: 9px; }
.au-leader-bio { line-height: 1.62; }
.au-leader-highlights { margin-top: 14px; }
.au-why-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 16px; }
.au-why-item { margin: 0; }
.au-collapsible-copy { display: grid; gap: 10px; margin-top: 12px; }
.au-compact-toggle {
  min-height: 42px; margin-top: 16px; padding: 0 18px; border: 1px solid var(--border);
  border-radius: 999px; background: #fff; color: var(--brand-primary); font-family: var(--font-body);
  font-size: 12px; font-weight: 900; cursor: pointer; box-shadow: 0 8px 22px rgba(13,129,130,.08);
}
.au-stats-toggle { width: 100%; border-radius: 14px; }

@media (max-width: 768px) {
  .au-section { padding: 42px 0; }
  .au-container { padding-left: 18px; padding-right: 18px; }
  .au-hero { min-height: auto; }
  .au-hero-inner { padding-top: 44px; padding-bottom: 42px; }
  .au-hero-layout { gap: 24px; }
  .au-hero-video-wrap { height: 250px; }
  .au-hero-stat { padding: 14px 6px; }
  .au-hero-stat-number { font-size: 20px; }
  .au-hero-stat-label { font-size: 8px; letter-spacing: .7px; }
  .au-founders-grid { gap: 24px; }
  .au-founders-image-placeholder { height: 300px; }
  .au-founders-badge { bottom: 10px; right: 10px; padding: 11px 14px; }
  .au-vm-header { margin-bottom: 22px; }
  .au-vm-grid { gap: 14px; margin-bottom: 18px; }
  .au-vm-card { padding: 22px 18px; }
  .au-vm-image-wrap { height: 175px; }
  .au-values-grid { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px; }
  .au-value-card { padding: 16px 14px; }
  .au-value-desc { display: none; }
  .au-stats-split-layout { gap: 18px; }
  .au-stats-list { max-height: none; }
  .au-stats-list-item { min-height: 64px; }
  .au-stats-preview-image { min-height: 220px; }
  .au-stats-preview-body { padding: 18px; }
  .au-leader-tabs { margin-bottom: 18px; }
  .au-leader-panel { padding: 18px; gap: 20px; }
  .au-leader-avatar-lg { min-height: 280px; }
  .au-leader-bio-list .au-leader-bio:nth-child(n+3) { display: block; }
  .au-leader-highlights { gap: 6px; }
  .au-why-list { grid-template-columns: 1fr; gap: 8px; }
  .au-why-image-placeholder { height: 270px; }
  .au-cta-v2-inner { padding-top: 44px; padding-bottom: 44px; }
}

@media (max-width: 480px) {
  .au-section { padding: 34px 0; }
  .au-section-title { font-size: 28px; margin-bottom: 14px; }
  .au-body-text { font-size: 14px; line-height: 1.6; }
  .au-hero-video-wrap { height: 215px; }
  .au-hero-stat-row { grid-template-columns: repeat(3, 1fr); }
  .au-hero-stat:nth-child(n+4) { display: none; }
  .au-founders-image-placeholder { height: 260px; }
  .au-vm-image-wrap { height: 150px; }
  .au-vm-mission-item:nth-child(n+4) { display: none; }
  .au-leader-avatar-lg { min-height: 240px; }
  .au-leader-role-badge, .au-leader-credentials { margin-bottom: 10px; }
  .au-why-image-wrap { display: none; }
  .au-compact-toggle { width: 100%; justify-content: center; }
}


/* ===== Compact mobile statistics redesign ===== */
@media (max-width: 640px) {
  .au-statistics-section {
    padding: 42px 0 !important;
  }

  .au-statistics-header {
    margin: 0 auto 22px !important;
    padding: 0 4px;
  }

  .au-statistics-header .au-eyebrow {
    margin-bottom: 9px !important;
    font-size: 9px !important;
    letter-spacing: 1.4px !important;
  }

  .au-statistics-header .au-section-title {
    margin-bottom: 0 !important;
    font-size: 29px !important;
    line-height: 1.05 !important;
  }

  /* Remove the descriptive paragraph and the large preview block on mobile. */
  .au-statistics-intro,
  .au-stats-preview {
    display: none !important;
  }

  .au-stats-split-layout {
    display: block !important;
  }

  .au-stats-list {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 10px !important;
    max-height: none !important;
    overflow: visible !important;
    padding: 0 !important;
  }

  .au-stats-list-line,
  .au-stats-list-marker {
    display: none !important;
  }

  .au-stats-list-item {
    min-width: 0 !important;
    padding: 0 !important;
    border: 1px solid rgba(255,255,255,.14) !important;
    border-radius: 16px !important;
    background: rgba(255,255,255,.075) !important;
    overflow: hidden !important;
  }

  .au-stats-list-content,
  .au-stats-list-item.active .au-stats-list-content {
    min-height: 112px !important;
    padding: 15px 13px !important;
    border: 0 !important;
    border-radius: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    transform: none !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
  }

  .au-stats-list-item.active {
    border-color: rgba(215,181,109,.6) !important;
    background: rgba(255,255,255,.12) !important;
  }

  .au-stats-list-meta {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin: 0 0 16px !important;
    font-size: 8px !important;
    letter-spacing: 1px !important;
  }

  .au-stats-list-meta > span:first-child {
    color: rgba(255,255,255,.45) !important;
  }

  .au-stats-list-meta strong {
    font-size: 18px !important;
    line-height: 1 !important;
    letter-spacing: 0 !important;
  }

  .au-stats-list-label {
    color: #fff !important;
    font-family: var(--font-body) !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    line-height: 1.3 !important;
  }

  .au-stats-list-desc {
    display: none !important;
  }

  .au-stats-toggle {
    grid-column: 1 / -1 !important;
    width: 100% !important;
    min-height: 44px !important;
    margin-top: 2px !important;
    justify-content: center !important;
    border-color: rgba(255,255,255,.2) !important;
    background: rgba(255,255,255,.1) !important;
    color: #fff !important;
  }
}

@media (max-width: 380px) {
  .au-stats-list-content,
  .au-stats-list-item.active .au-stats-list-content {
    min-height: 104px !important;
    padding: 13px 11px !important;
  }

  .au-stats-list-meta strong {
    font-size: 16px !important;
  }

  .au-stats-list-label {
    font-size: 11px !important;
  }
}


/* Hide About Us hero video on mobile */
@media (max-width: 767px) {
  .au-hero-video-wrap {
    display: none !important;
  }

  .au-hero-layout {
    grid-template-columns: 1fr !important;
  }

  .au-hero-copy {
    max-width: 100% !important;
  }

  .au-hero-inner {
    padding-top: 44px !important;
    padding-bottom: 44px !important;
  }
}


/* =====================================================
   FINAL MOBILE READABILITY + STAT CARD COMPACTNESS
===================================================== */
@media (max-width: 640px) {
  .au-eyebrow,
  .au-statistics-header .au-eyebrow {
    font-size: 10.5px !important;
    line-height: 1.35 !important;
  }

  .au-body-text,
  .au-hero-sub,
  .au-leader-bio,
  .au-vm-body,
  .au-value-desc,
  .au-why-item {
    font-size: 14px !important;
  }

  .au-vm-label,
  .au-hero-stat-label,
  .au-badge-loc,
  .au-leader-tab-role {
    font-size: 11px !important;
  }

  .au-statistics-header .au-section-title {
    font-size: 32px !important;
  }

  .au-stats-list {
    gap: 9px !important;
  }

  .au-stats-list-item {
    min-height: 0 !important;
  }

  .au-stats-list-content,
  .au-stats-list-item.active .au-stats-list-content {
    min-height: 92px !important;
    padding: 12px !important;
    justify-content: flex-start !important;
  }

  .au-stats-list-meta {
    margin: 0 0 9px !important;
    font-size: 9.5px !important;
    line-height: 1.15 !important;
  }

  .au-stats-list-meta strong {
    font-size: 20px !important;
    line-height: 1.05 !important;
  }

  .au-stats-list-label {
    margin-top: auto !important;
    font-size: 13.5px !important;
    line-height: 1.3 !important;
  }

  .au-stats-toggle {
    font-size: 13px !important;
  }
}

@media (max-width: 380px) {
  .au-stats-list-content,
  .au-stats-list-item.active .au-stats-list-content {
    min-height: 88px !important;
    padding: 11px 10px !important;
  }

  .au-stats-list-meta {
    margin-bottom: 8px !important;
    font-size: 9px !important;
  }

  .au-stats-list-meta strong {
    font-size: 18px !important;
  }

  .au-stats-list-label {
    font-size: 13px !important;
  }
}


/* =====================================================
   FINAL MOBILE FONT READABILITY PASS
   Raises all remaining tiny labels/captions on mobile.
===================================================== */
@media (max-width: 640px) {
  .au-eyebrow,
  .au-statistics-header .au-eyebrow {
    font-size: 11.5px !important;
    letter-spacing: 1.2px !important;
  }

  .au-hero-stat-label {
    font-size: 10px !important;
    letter-spacing: 0.8px !important;
    line-height: 1.35 !important;
  }

  .au-badge-loc {
    font-size: 12px !important;
    line-height: 1.4 !important;
  }

  .au-vm-label {
    font-size: 12px !important;
    line-height: 1.4 !important;
  }

  .au-leader-tab-name {
    font-size: 15px !important;
    line-height: 1.35 !important;
  }

  .au-leader-tab-role {
    font-size: 12.5px !important;
    line-height: 1.45 !important;
  }

  .au-leader-highlight {
    font-size: 12.5px !important;
    line-height: 1.4 !important;
  }

  .au-compact-toggle,
  .au-leader-profile-link,
  .au-btn-primary,
  .au-btn-ghost,
  .au-cta-primary-btn,
  .au-cta-secondary-btn,
  .au-cta-call-btn {
    font-size: 14px !important;
  }

  .au-cta-v2-trust-item,
  .au-wfc-label,
  .au-stats-toggle {
    font-size: 12.5px !important;
  }

  .au-stats-list-meta {
    font-size: 10.5px !important;
    letter-spacing: .75px !important;
  }

  .au-stats-list-meta strong {
    font-size: 21px !important;
  }

  .au-stats-list-label {
    font-size: 14px !important;
  }

  .au-value-title {
    font-size: 17px !important;
  }

  .au-value-desc,
  .au-why-item,
  .au-vm-body,
  .au-body-text,
  .au-leader-bio,
  .au-hero-sub,
  .au-cta-v2-sub {
    font-size: 15px !important;
    line-height: 1.65 !important;
  }
}

@media (max-width: 380px) {
  .au-hero-stat-label {
    font-size: 9.5px !important;
  }

  .au-stats-list-meta {
    font-size: 10px !important;
  }

  .au-stats-list-meta strong {
    font-size: 19px !important;
  }

  .au-stats-list-label {
    font-size: 13.5px !important;
  }

  .au-leader-tab-role,
  .au-leader-highlight,
  .au-cta-v2-trust-item {
    font-size: 12px !important;
  }
}


/* =====================================================
   LEADERSHIP MOBILE CARDS — LARGER, CLEARER TEXT
===================================================== */
@media (max-width: 640px) {
  .au-leader-tabs {
    gap: 12px !important;
  }

  .au-leader-tab {
    min-height: 84px !important;
    padding: 14px 15px !important;
    gap: 14px !important;
    border-radius: 18px !important;
  }

  .au-leader-tab-avatar {
    width: 52px !important;
    height: 52px !important;
    flex: 0 0 52px !important;
    font-size: 14px !important;
  }

  .au-leader-tab-name {
    font-size: 16px !important;
    font-weight: 800 !important;
    line-height: 1.25 !important;
    margin-bottom: 5px !important;
  }

  .au-leader-tab-role {
    font-size: 13.5px !important;
    line-height: 1.45 !important;
    color: #5A7774 !important;
  }
}

@media (max-width: 380px) {
  .au-leader-tab {
    min-height: 80px !important;
    padding: 13px !important;
  }

  .au-leader-tab-avatar {
    width: 48px !important;
    height: 48px !important;
    flex-basis: 48px !important;
  }

  .au-leader-tab-name {
    font-size: 15px !important;
  }

  .au-leader-tab-role {
    font-size: 13px !important;
  }
}

/* =====================================================
   FINAL SMALL-TEXT ACCESSIBILITY PASS
   Keeps supporting text readable across all screen sizes.
===================================================== */
.au-eyebrow,
.au-img-hint,
.au-badge-loc,
.au-vm-label,
.au-stats-list-meta,
.au-stats-preview-top,
.au-stats-preview-value span,
.au-stats-preview-progress,
.au-stats-navigation button,
.au-leader-credentials,
.au-leader-tab-role,
.au-leader-highlight,
.au-wfc-label,
.au-cta-v2-trust-item,
.au-monitor-top,
.au-monitor-display-heading span,
.au-monitor-selected span,
.au-monitor-footer > span,
.au-monitor-footer a {
  font-size: 13px !important;
  line-height: 1.45 !important;
}

.au-founders-attr,
.au-value-desc,
.au-stats-list-desc,
.au-stats-preview-body p,
.au-leader-tab-name,
.au-monitor-selected strong,
.au-monitor-selected p,
.au-care-option {
  font-size: 15px !important;
  line-height: 1.6 !important;
}

.au-btn-primary,
.au-btn-ghost,
.au-compact-toggle,
.au-leader-profile-link,
.au-cta-primary-btn,
.au-cta-secondary-btn,
.au-cta-call-btn {
  font-size: 15px !important;
}

@media (max-width: 640px) {
  .au-eyebrow,
  .au-img-hint,
  .au-badge-loc,
  .au-vm-label,
  .au-hero-stat-label,
  .au-stats-list-meta,
  .au-stats-preview-top,
  .au-stats-preview-value span,
  .au-stats-preview-progress,
  .au-stats-navigation button,
  .au-leader-credentials,
  .au-leader-tab-role,
  .au-leader-highlight,
  .au-wfc-label,
  .au-cta-v2-trust-item,
  .au-monitor-top,
  .au-monitor-display-heading span,
  .au-monitor-selected span,
  .au-monitor-footer > span,
  .au-monitor-footer a {
    font-size: 13px !important;
    line-height: 1.5 !important;
  }

  .au-body-text,
  .au-hero-sub,
  .au-vm-body,
  .au-value-desc,
  .au-why-item,
  .au-leader-bio,
  .au-stats-list-desc,
  .au-stats-preview-body p,
  .au-monitor-selected p,
  .au-care-option,
  .au-cta-v2-sub {
    font-size: 16px !important;
    line-height: 1.7 !important;
  }

  .au-leader-tab-name,
  .au-monitor-selected strong {
    font-size: 16px !important;
  }
}


        /* =========================================================
           ABSOLUTE FINAL HERO PHONE CTA
           ========================================================= */

        .au-hero-actions .au-btn-ghost {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 10px !important;
          min-height: 52px !important;
          padding: 7px 18px 7px 8px !important;
          border: 1px solid rgba(255,255,255,.34) !important;
          border-radius: 999px !important;
          background: rgba(255,255,255,.12) !important;
          color: #FFFFFF !important;
          opacity: 1 !important;
          font-size: 15px !important;
          font-weight: 800 !important;
          line-height: 1 !important;
          text-decoration: none !important;
          white-space: nowrap !important;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.10),
            0 10px 24px rgba(0,0,0,.10) !important;
          backdrop-filter: blur(10px) !important;
          -webkit-backdrop-filter: blur(10px) !important;
          transition:
            transform .2s ease,
            background .2s ease,
            border-color .2s ease,
            box-shadow .2s ease !important;
        }

        .au-hero-actions .au-btn-ghost:hover {
          transform: translateY(-2px) !important;
          background: rgba(255,255,255,.18) !important;
          border-color: rgba(255,255,255,.55) !important;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.14),
            0 14px 30px rgba(0,0,0,.14) !important;
        }

        .au-hero-actions .au-phone-icon {
          display: inline-grid !important;
          width: 38px !important;
          height: 38px !important;
          flex: 0 0 38px !important;
          place-items: center !important;
          border-radius: 50% !important;
          background: #FFFFFF !important;
          color: #0D8182 !important;
          box-shadow: 0 6px 16px rgba(0,0,0,.12) !important;
        }

        .au-hero-actions .au-phone-icon svg {
          width: 16px !important;
          height: 16px !important;
          stroke-width: 2.2 !important;
        }

        .au-hero-actions .au-phone-number {
          display: inline-block !important;
          color: #FFFFFF !important;
          font-size: 15px !important;
          font-weight: 900 !important;
          letter-spacing: .01em !important;
        }

        @media (max-width: 760px) {
          .au-hero-actions {
            gap: 10px !important;
          }

          .au-hero-actions .au-btn-ghost {
            width: 100% !important;
            min-height: 52px !important;
            padding: 7px 16px 7px 8px !important;
            justify-content: flex-start !important;
            border-radius: 15px !important;
            background: rgba(255,255,255,.12) !important;
          }

          .au-hero-actions .au-phone-icon {
            width: 38px !important;
            height: 38px !important;
            flex-basis: 38px !important;
          }

          .au-hero-actions .au-phone-number {
            font-size: 15px !important;
          }
        }

        @media (max-width: 420px) {
          .au-hero-actions .au-btn-ghost {
            min-height: 50px !important;
          }

          .au-hero-actions .au-phone-icon {
            width: 36px !important;
            height: 36px !important;
            flex-basis: 36px !important;
          }
        }


`}</style>
    </>
  );
}
