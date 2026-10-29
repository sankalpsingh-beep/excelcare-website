import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";
import { ServiceStyles, Label } from "./ServicePageLayout";

import emergencyImg from "../../assets/images/Services/emergency-trauma.jpg";
import icuImg from "../../assets/images/Services/icu-critical-care.jpg";
import otImg from "../../assets/images/Services/operation-theatre.jpg";
import homecareImg from "../../assets/images/Services/homecare.jpg";
import laboratoryImg from "../../assets/images/Services/laboratory.jpg";
import pharmacyImg from "../../assets/images/Services/pharmacy.jpg";
import radiologyImg from "../../assets/images/Services/radiology.jpg";
import dialysisImg from "../../assets/images/Services/dialysis.jpg";

const services = [
  {
    title: "24/7 Emergency and Trauma Care",
    eyebrow: "Emergency · Trauma · Golden Hour Care",
    slug: "emergency-and-trauma",
    image: emergencyImg,
    summary: "Round-the-clock emergency support with ER triage, resuscitation bay, trained teams, ICU, lab and CT support.",
  },
  {
    title: "ICU and Critical Care",
    eyebrow: "Critical Care · ICU · HDU",
    slug: "icu-and-critical-care",
    image: icuImg,
    summary: "21-bedded ICU and HDU setup with advanced ventilators, isolation ICU, portable imaging and 24/7 dialysis support.",
  },
  {
    title: "Operation Theatres",
    eyebrow: "Surgical Care · OT Complex",
    slug: "operation-theatres",
    image: otImg,
    summary: "3 major and 1 minor OT with HEPA filtration, dedicated air handling and advanced surgical infrastructure.",
  },
  {
    title: "Homecare Services",
    eyebrow: "Homecare · Nursing · Diagnostics",
    slug: "homecare-services",
    image: homecareImg,
    summary: "Lab sample collection, nursing support, medicine delivery and selected home visits arranged when required.",
  },
  {
    title: "Laboratory Services",
    eyebrow: "Lab · Emergency Testing",
    slug: "laboratory-services",
    image: laboratoryImg,
    summary: "Routine and emergency blood testing, culture sample support and automated analyser-backed diagnostics.",
  },
  {
    title: "Pharmacy",
    eyebrow: "24/7 Pharmacy · Safe Medication",
    slug: "pharmacy",
    image: pharmacyImg,
    summary: "24/7 medication access for emergency, outpatient and inpatient care with ward, ICU and OT supply.",
  },
  {
    title: "Radiology and Imaging",
    eyebrow: "Imaging · CT · Ultrasound",
    slug: "radiology-and-imaging",
    image: radiologyImg,
    summary: "24/7 emergency X-ray and CT, bedside ICU imaging, ultrasound, ultrasound-guided procedures and Doppler studies.",
  },
  {
    title: "Dialysis Unit",
    eyebrow: "Dialysis · Kidney Support",
    slug: "dialysis-unit",
    image: dialysisImg,
    summary: "10-bedded dialysis unit with ICU dialysis support, double RO filtration and trained technicians around the clock.",
  },
];

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || shown) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -45px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <div ref={ref} className={`ec-reveal ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function ServicesIndexPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Hospital Services | Excelcare Hospital Bangalore";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <>
      <main className="excelcare-services-page">
        <section className="services-index-hero">
          <div className="hero-grid-pattern" />
          <div className="ec-container index-hero-content">
            <Reveal>
              <Label light>Excelcare Hospital Services</Label>
              <h1>Advanced hospital services built around safety, access and continuity of care.</h1>
              <p>
                Explore Excelcare’s core hospital services across emergency care, ICU, operation theatres,
                diagnostics, pharmacy, dialysis and homecare support.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="service-section section-light">
          <div className="ec-container services-index-grid">
            {services.map((page, index) => (
              <Reveal delay={index * 55} key={page.slug}>
                <Link to={`/services/${page.slug}`} className="index-service-card">
                  <img src={page.image} alt={page.title} />
                  <div>
                    <span>{page.eyebrow}</span>
                    <h2>{page.title}</h2>
                    <p>{page.summary}</p>
                    <small>View service →</small>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <ServiceStyles />
        <style>{`
      .services-index-hero {
  position: relative;
  padding: 118px 0 88px;
  color: #ffffff;
  background: linear-gradient(135deg, #03383D 0%, #0D8182 58%, #06686A 100%);
  overflow: hidden;
  isolation: isolate;
}
  .services-index-hero .ec-container {
  width: min(1120px, calc(100% - 40px));
  margin-left: 0;
  margin-right: auto;
  padding-left: 44px;
}
.index-hero-content {
  position: relative;
  z-index: 2;
  max-width: 1040px;
  padding: 24px 0;
  text-align: left;
}

          .index-hero-content h1 {
  max-width: 980px;
  margin: 0;
  color: #ffffff;
  font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
  font-size: clamp(40px, 5.2vw, 72px);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 1.04;
}
  .services-index-hero .ec-label,
.services-index-hero .ec-label.light {
  background: rgba(255, 255, 255, 0.18) !important;
  color: #ffffff !important;
  border: 1px solid rgba(255, 255, 255, 0.32) !important;
  border-left: 5px solid #d7b56d !important;
  box-shadow: none !important;
}

          .index-hero-content p {
            max-width: 760px;
            margin: 24px 0 0;
            color: rgba(255,255,255,.86);
            font-size: 16.5px;
            line-height: 1.82;
            font-weight: 500;
          }

          .services-index-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }

          .index-service-card {
            position: relative;
            min-height: 340px;
            overflow: hidden;
            border-radius: 28px;
            display: block;
            text-decoration: none;
            color: #ffffff;
            box-shadow: 0 32px 90px rgba(1, 50, 56, 0.16);
            border: 1px solid rgba(13,129,130,.18);
            background: #0D8182;
            transition: transform .28s ease, box-shadow .28s ease;
          }

          .index-service-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 40px 100px rgba(1,50,56,.2);
          }

          .index-service-card img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
            opacity: .34;
            transition: transform .8s ease;
          }

          .index-service-card:hover img {
            transform: scale(1.045);
          }

          .index-service-card::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(3,56,61,.2), rgba(3,56,61,.9));
          }

          .index-service-card div {
            position: absolute;
            z-index: 2;
            left: 24px;
            right: 24px;
            bottom: 24px;
          }

          .index-service-card span {
            color: rgba(255,255,255,.78);
            font-size: 10px;
            font-weight: 900;
            letter-spacing: .12em;
            text-transform: uppercase;
          }

          .index-service-card h2 {
            margin: 10px 0;
            color: #ffffff;
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
            font-size: 32px;
            font-weight: 400;
            line-height: 1.08;
          }

          .index-service-card p {
            margin: 0;
            color: rgba(255,255,255,.84);
            font-size: 14px;
            line-height: 1.65;
          }

          .index-service-card small {
            display: inline-block;
            margin-top: 18px;
            color: #ffffff;
            font-weight: 900;
          }

          @media (max-width: 900px) {
            .services-index-grid { grid-template-columns: 1fr; }
          }

          @media (max-width: 760px) {
            .services-index-hero { padding: 86px 0 66px; }
            .index-hero-content h1 { font-size: 38px; }
            .index-hero-content p { font-size: 14px; line-height: 1.72; }
            .index-service-card { min-height: 330px; border-radius: 24px; }
            .index-service-card h2 { font-size: 27px; }
          }
.services-index-hero .ec-container {
  width: min(100% - 28px, 1120px);
  margin-left: auto;
  margin-right: auto;
  padding-left: 0;
}

.services-index-hero {
  padding: 82px 0 62px;
}

.index-hero-content h1 {
  font-size: 38px;
}
          @media (max-width: 430px) {
            .index-hero-content h1 { font-size: 32px; }
          }
        `}</style>
      </main>
      <ContactFooter />
    </>
  );
}
