
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import ContactFooter from "../components/home/ContactFooter";
import cardiologyImg from "../assets/images/Specialities/speciality/01-cardiology.jpg";
import dermatologyImg from "../assets/images/Specialities/speciality/02-dermatology.png";
import diabetologyImg from "../assets/images/Specialities/speciality/03-diabetology.png";
import endocrinologyImg from "../assets/images/Specialities/speciality/04-endocrinology.png";
import entImg from "../assets/images/Specialities/speciality/05-ent.jpg";
import familyMedicineImg from "../assets/images/Specialities/speciality/06-family-medicine.png";
import generalMedicineImg from "../assets/images/Specialities/speciality/07-general-medicine.jpg";
import generalSurgeryImg from "../assets/images/Specialities/speciality/08-general-surgery.png";
import geriatricsImg from "../assets/images/Specialities/speciality/09-geriatrics.png";
import maxillofacialSurgeryImg from "../assets/images/Specialities/speciality/10-maxillofacial-surgery.png";
import medicalOncologistImg from "../assets/images/Specialities/speciality/11-medical-oncologist.jpg";
import medicalGastroenterologistImg from "../assets/images/Specialities/speciality/12-medical-gastroenterologist.png";
import nephrologyImg from "../assets/images/Specialities/speciality/13-nephrology.png";
import neurologyImg from "../assets/images/Specialities/speciality/14-neurology.png";
import neurosurgeryImg from "../assets/images/Specialities/speciality/15-neurosurgery.png";
import obgImg from "../assets/images/Specialities/speciality/16-obstetrics-and-gynecology.jpg";
import oncoSurgeryImg from "../assets/images/Specialities/speciality/17-onco-surgery.jpg";
import orthopedicsImg from "../assets/images/Specialities/speciality/ortho.png";
import pulmonologyImg from "../assets/images/Specialities/speciality/19-pulmonology.jpg";
//import psychiatristImg from "../assets/images/Specialities/speciality/20-psychiatrist.jpg";
//import psychologistImg from "../assets/images/Specialities/speciality/21-psychologist.png";
//import counsellingImg from "../assets/images/Specialities/speciality/22-psychology-and-counselling.png";
import sportsMedicineImg from "../assets/images/Specialities/speciality/23-sports-medicine.png";
import surgicalGastroImg from "../assets/images/Specialities/speciality/24-surgical-gastroenterology.png";
import vascularSurgeonImg from "../assets/images/Specialities/speciality/25-vascular-surgeon.png";
import urologyImg from "../assets/images/Specialities/speciality/urology.png";
import yogaTherapistImg from "../assets/images/Specialities/speciality/27-yoga-therapist.png";
const specialityImages = {
  cardiology: cardiologyImg,
  dermatology: dermatologyImg,
  diabetology: diabetologyImg,
  endocrinology: endocrinologyImg,
  ent: entImg,
  family: familyMedicineImg,
  medicine: generalMedicineImg,
  surgery: generalSurgeryImg,
  geriatrics: geriatricsImg,
  maxillofacial: maxillofacialSurgeryImg,
  oncology: medicalOncologistImg,
  gastroenterology: medicalGastroenterologistImg,
  nephrology: nephrologyImg,
  neurology: neurologyImg,
  neurosurgery: neurosurgeryImg,
  obg: obgImg,
  oncoSurgery: oncoSurgeryImg,
  orthopedics: orthopedicsImg,
  pulmonology: pulmonologyImg,
 // psychiatrist: psychiatristImg,
 // psychologist: psychologistImg,
 // counselling: counsellingImg,
  sports: sportsMedicineImg,
  surgicalGastro: surgicalGastroImg,
  vascular: vascularSurgeonImg,
  urology: urologyImg,
  yoga: yogaTherapistImg,

  hero: generalMedicineImg,
};

const specialityData = [
  {
    title: "Cardiology",
    inNavbar: true,
    route: "/specialities/cardiology",
    category: "Medical",
    image: specialityImages.cardiology,
    blurb: "Heart care focused on diagnosis, treatment and long-term cardiovascular health.",
    featured: true,
  },
  {
    title: "Dermatology",
    route: "/specialities/dermatology",
    category: "Medical",
    image: specialityImages.dermatology,
    blurb: "Comprehensive skin, hair and nail care with modern clinical evaluation.",
  },
  {
    title: "Diabetology",
    route: "/specialities/diabetology",
    category: "Medical",
    image: specialityImages.diabetology,
    blurb: "Focused diabetes care, monitoring and metabolic management.",
  },
  {
    title: "Endocrinology",
    route: "/specialities/endocrinology",
    category: "Medical",
    image: specialityImages.endocrinology,
    blurb: "Expert care for hormone-related disorders and endocrine conditions.",
  },
  {
    title: "ENT",
    route: "/specialities/ent",
    category: "Medical",
    image: specialityImages.ent,
    blurb: "Specialized care for ear, nose and throat disorders.",
  },
  {
    title: "Family Medicine",
    route: "/specialities/family-medicine",
    category: "Primary Care",
    image: specialityImages.family,
    blurb: "Continuity-led care for individuals and families across life stages.",
  },
  {
    title: "General Medicine",
    inNavbar: true,
    route: "/specialities/general-medicine",
    category: "Medical",
    image: specialityImages.medicine,
    blurb: "Broad internal medicine support for acute and chronic health concerns.",
    featured: true,
  },
  {
    title: "General Surgery",
    inNavbar: true,
    route: "/specialities/general-surgery",
    category: "Surgical",
    image: specialityImages.surgery,
    blurb: "Safe and structured surgical care across common operative conditions.",
  },
  {
    title: "Geriatrics",
    route: "/specialities/geriatrics",
    category: "Medical",
    image: specialityImages.geriatrics,
    blurb: "Senior-focused healthcare addressing complex age-related needs.",
  },
  {
    title: "Maxillofacial Surgery",
    route: "/specialities/maxillofacial-surgery",
    category: "Surgical",
    image: specialityImages.maxillofacial,
    blurb: "Specialized surgical care for facial, jaw and oral conditions.",
  },
  {
    title: "Medical Oncologist",
    route: "/specialities/medical-oncology",
    category: "Medical",
    image: specialityImages.oncology,
    blurb: "Evidence-based medical cancer care and treatment planning.",
  },
  {
    title: "Medical Gastroenterologist",
    route: "/specialities/gastroenterology",
    category: "Medical",
    image: specialityImages.gastroenterology,
    blurb: "Advanced digestive care for GI, liver and related conditions.",
  },
  {
    title: "Nephrology",
    inNavbar: true,
    route: "/specialities/nephrology",
    category: "Medical",
    image: specialityImages.nephrology,
    blurb: "Kidney care with emphasis on diagnosis, treatment and renal monitoring.",
  },
  {
    title: "Natural Bypass / EECP",
    inNavbar: true,
    route: "/specialities/natural-bypass-eecp",
    category: "Medical",
    image: specialityImages.cardiology,
    blurb:
      "Non-invasive EECP support for selected patients with chronic heart-related symptoms.",
  },
  {
    title: "Neurology",
    route: "/specialities/neurology",
    category: "Medical",
    image: specialityImages.neurology,
    blurb: "Specialized evaluation and care for neurological disorders.",
  },
  {
    title: "Neurosurgery",
    route: "/specialities/neurosurgery",
    category: "Surgical",
    image: specialityImages.neurosurgery,
    blurb: "Advanced surgical support for brain, spine and nerve conditions.",
  },
  {
    title: "Obstetrics & Gynecology",
    route: "/specialities/obstetrics-and-gynecology",
    category: "Women’s Health",
    image: specialityImages.obg,
    blurb: "Dedicated women’s healthcare across routine, preventive and clinical needs.",
    featured: true,
  },
  {
    title: "Onco Surgery",
    route: "/specialities/onco-surgery",
    category: "Surgical",
    image: specialityImages.oncoSurgery,
    blurb: "Cancer surgery with coordinated multidisciplinary support.",
  },
  {
    title: "Orthopedics",
    inNavbar: true,
    route: "/specialities/orthopaedics",
    category: "Surgical",
    image: specialityImages.orthopedics,
    blurb: "Bone, joint, ligament and mobility-focused orthopedic care.",
  },
  {
    title: "Pulmonology",
    inNavbar: true,
    route: "/specialities/pulmonology",
    category: "Medical",
    image: specialityImages.pulmonology,
    blurb: "Respiratory care for lung, airway and breathing-related concerns.",
  },
  //{
    //title: "Psychiatrist",
  //  category: "Mental Wellness",
   // image: specialityImages.psychiatrist,
   // blurb: "Clinical mental health support through diagnosis and medical treatment.",
  //},
  //{
   // title: "Psychologist",
  //  category: "Mental Wellness",
  //  image: specialityImages.psychologist,
  //  blurb: "Psychological care focused on wellbeing, coping and emotional support.",
  //},
 // {
  //  title: "Psychology & Counselling",
    //category: "Mental Wellness",
   // image: specialityImages.counselling,
   // blurb: "Supportive counselling and guided care for emotional and behavioural health.",
 // },
  {
    title: "Sports Medicine",
    inNavbar: true,
    route: "/specialities/esmi",
    category: "Surgical",
    image: specialityImages.sports,
    blurb: "Performance, injury recovery and rehabilitation-focused musculoskeletal care.",
  },
  {
    title: "Surgical Gastroenterology",
    route: "/specialities/surgical-gastroenterology",
    category: "Surgical",
    image: specialityImages.surgicalGastro,
    blurb: "Surgical management for advanced digestive and abdominal conditions.",
  },
  {
    title: "Vascular Surgeon",
    route: "/specialities/vascular-surgeon",
    category: "Surgical",
    image: specialityImages.vascular,
    blurb: "Vascular care for arteries, veins and circulatory concerns.",
  },
  {
    title: "Urology",
    route: "/specialities/urology",
    category: "Surgical",
    image: specialityImages.urology,
    blurb: "Urological care for urinary tract and related conditions.",
  },
  {
    title: "Yoga Therapist",
    route: "/specialities/yoga-therapist",
    category: "Wellness",
    image: specialityImages.yoga,
    blurb: "Therapeutic wellness support through guided yoga-based care.",
  },
];

const filterTabs = [
  "All",
  "Medical",
  "Surgical",
  "Primary Care",
  "Women’s Health",
  "Wellness",
];

export default function Specialities() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const filteredSpecialities = useMemo(() => {
    return specialityData.filter((item) => {
      const matchesFilter =
        activeFilter === "All" || item.category === activeFilter;

      const term = search.trim().toLowerCase();
      const matchesSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.blurb.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const searchSuggestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return [];

    return specialityData
      .filter((item) =>
        item.title.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.blurb.toLowerCase().includes(term)
      )
      .sort((a, b) => {
        const aStarts = a.title.toLowerCase().startsWith(term) ? 0 : 1;
        const bStarts = b.title.toLowerCase().startsWith(term) ? 0 : 1;
        return aStarts - bStarts || a.title.localeCompare(b.title);
      })
      .slice(0, 6);
  }, [search]);

  return (
    <>
      <main className="sp-page">
        {/* HERO */}
        <section className="sp-hero">
          <div className="sp-hero-media">
            <img
              src={specialityImages.hero}
              alt="Doctor consulting a patient at Excelcare Hospital"
            />
            <div className="sp-hero-overlay" />
            <div className="sp-hero-grid" />
          </div>

          <div className="sp-container sp-hero-inner">
            <div className="sp-hero-copy">
              <div className="sp-eyebrow">Excelcare Specialities</div>

              <h1>
                Multispeciality care,
                <span>delivered with depth, precision and trust.</span>
              </h1>

              <p>
                Explore Excelcare Hospital’s medical, surgical and wellness
                specialities, supported by experienced consultants, modern
                diagnostics and coordinated patient care.
              </p>

              <div className="sp-hero-summary">
                <div>
                  <strong>{specialityData.length}</strong>
                  <span>Specialities listed</span>
                </div>

                <div>
                  <strong>30+</strong>
                  <span>Consultant doctors</span>
                </div>

                <div>
                  <strong>24/7</strong>
                  <span>Emergency support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FILTERS */}
        <section className="sp-section sp-filters-section" id="specialities-directory">
          <div className="sp-container">
            <div className="sp-filter-shell">
              <div className="sp-search-wrap">
                <input
                  type="text"
                  placeholder="Search specialities"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 150)}
                  autoComplete="off"
                  aria-autocomplete="list"
                  aria-expanded={searchFocused && searchSuggestions.length > 0}
                />

                {searchFocused && searchSuggestions.length > 0 && (
                  <div className="sp-search-suggestions" role="listbox">
                    {searchSuggestions.map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        className="sp-search-suggestion"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setSearch(item.title);
                          setActiveFilter("All");
                          setSearchFocused(false);
                        }}
                      >
                        <span className="sp-search-suggestion-title">{item.title}</span>
                        <span className="sp-search-suggestion-category">{item.category}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="sp-tabs">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={activeFilter === tab ? "active" : ""}
                    onClick={() => setActiveFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="sp-mobile-filter">
                <label htmlFor="speciality-category">Filter by category</label>
                <select
                  id="speciality-category"
                  value={activeFilter}
                  onChange={(e) => setActiveFilter(e.target.value)}
                >
                  {filterTabs.map((tab) => (
                    <option key={tab} value={tab}>
                      {tab}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sp-results-meta">
                Showing <strong>{filteredSpecialities.length}</strong> specialities
              </div>
            </div>
          </div>
        </section>

        {/* GRID */}
        <section className="sp-section sp-grid-section">
          <div className="sp-container">
            <div className="sp-directory-heading">
              <div>
                <span className="sp-directory-kicker">Browse departments</span>
                <h2>Find the right speciality</h2>
              </div>
              <p>Select a department to learn more or enquire with our team.</p>
            </div>

            <div className="sp-grid">
              {filteredSpecialities.map((item, index) => (
                <Link
                  key={item.title}
                  to={item.inNavbar ? item.route : "/contact"}
                  className={`sp-card ${item.featured ? "sp-card-featured" : ""} ${
                    index % 7 === 0 ? "sp-card-tall" : ""
                  }`}
                  aria-label={
                    item.inNavbar
                      ? `Explore ${item.title}`
                      : `Enquire about ${item.title}`
                  }
                >
                  <div className="sp-card-image">
                    <img
                      src={item.image}
                      alt={`${item.title} at Excelcare Hospital`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="sp-card-overlay" />
                  </div>

                  <div className="sp-card-body">
                    <div className="sp-card-meta">
                      <span>{item.category}</span>
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.blurb}</p>

                    <span className="sp-card-link">
                      {item.inNavbar
                        ? "Explore Speciality →"
                        : "Enquire Now →"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="sp-cta">
          <div className="sp-container sp-cta-inner">
            <div>
              <div className="sp-section-tag sp-section-tag-light">Need guidance?</div>
              <h2>Not sure which speciality you need?</h2>
              <p>
                Our team can help guide you to the right department based on
                your symptoms, care needs or doctor referral.
              </p>
            </div>

            <div className="sp-cta-actions">
              <Link to="/contact" className="sp-btn sp-btn-light">
                Contact Hospital
              </Link>
              <Link to="/doctors" className="sp-btn sp-btn-outline-light">
                View Doctors
              </Link>
            </div>
          </div>
        </section>

        <ContactFooter />
      </main>

      <style>{`
        :root {
          --sp-teal: #0D8182;
          --sp-teal-dark: #0D8182;
          --sp-teal-mid: #0D8182;
          --sp-teal-light: rgba(13, 129, 130, 0.09);
          --sp-amber: #D7B56D;
          --sp-amber-light: rgba(215, 181, 109, 0.1);
          --sp-text: #1a1a1a;
          --sp-border: rgba(13, 129, 130, 0.14);
          --sp-shadow: 0 28px 70px rgba(13, 129, 130, 0.12);
          --sp-shadow-soft: 0 20px 44px rgba(13, 129, 130, 0.08);
          --sp-display: "DM Serif Display", "Playfair Display", serif;
          --sp-body: "DM Sans", Arial, sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        .sp-page {
          overflow: hidden;
          background: #ffffff;
          color: var(--sp-text);
          font-family: var(--sp-body);
        }

        .sp-container {
          width: min(1220px, calc(100% - 40px));
          margin: 0 auto;
        }

        .sp-section {
          padding: 88px 0;
        }

        .sp-eyebrow,
        .sp-section-tag {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .sp-eyebrow {
          color: #ffffff;
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.18);
          padding: 9px 14px;
          margin-bottom: 20px;
        }

        .sp-section-tag {
          color: var(--sp-teal);
          background: var(--sp-teal-light);
          padding: 8px 14px;
          margin-bottom: 16px;
        }

        .sp-section-tag-light {
          color: #ffffff;
          background: rgba(255,255,255,0.14);
        }

        /* HERO */
        .sp-hero {
          position: relative;
          min-height: 560px;
          display: flex;
          align-items: center;
          overflow: hidden;
          isolation: isolate;
          background: var(--sp-teal-dark);
        }

        .sp-hero-media,
        .sp-hero-media img,
        .sp-hero-overlay,
        .sp-hero-grid {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .sp-hero-media img {
          object-fit: cover;
          object-position: center;
        }

        .sp-hero-overlay {
          background:
            linear-gradient(
              90deg,
              rgba(13, 129, 130, 0.97) 0%,
              rgba(13, 129, 130, 0.88) 48%,
              rgba(13, 129, 130, 0.42) 100%
            );
        }

        .sp-hero-grid {
          opacity: 0.1;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 42px 42px;
        }

        .sp-hero-inner {
          position: relative;
          z-index: 2;
          display: block;
          padding: 82px 0 72px;
        }

        .sp-hero-copy {
          max-width: 760px;
        }

        .sp-hero-copy h1 {
          max-width: 760px;
          margin: 0;
          color: #ffffff;
          font-family: var(--sp-display);
          font-size: clamp(40px, 4.7vw, 60px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -0.035em;
        }

        .sp-hero-copy h1 span {
          display: block;
          margin-top: 10px;
          color: var(--sp-amber);
        }

        .sp-hero-copy p {
          max-width: 650px;
          margin: 24px 0 0;
          color: rgba(255,255,255,0.86);
          font-size: 16px;
          line-height: 1.78;
        }

        .sp-hero-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          max-width: 660px;
          gap: 12px;
          margin-top: 30px;
        }

        .sp-hero-summary > div {
          min-height: 92px;
          padding: 17px 18px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 16px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .sp-hero-summary strong {
          display: block;
          color: #ffffff;
          font-family: var(--sp-display);
          font-size: 27px;
          font-weight: 400;
          line-height: 1;
        }

        .sp-hero-summary span {
          display: block;
          margin-top: 8px;
          color: rgba(255,255,255,0.72);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          line-height: 1.35;
          text-transform: uppercase;
        }


        .sp-btn {
          min-height: 50px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 0 24px;
          border-radius: 999px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 800;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .sp-btn:hover {
          transform: translateY(-2px);
        }


        .sp-btn-light {
          color: var(--sp-teal-dark);
          background: #ffffff;
        }

        .sp-btn-outline-light {
          color: #ffffff;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.32);
        }

        /* BAND */

        /* FILTERS */
        .sp-filters-section {
          padding-top: 28px;
          padding-bottom: 20px;
        }

        .sp-filter-shell {
          padding: 22px;
          border-radius: 28px;
          border: 1px solid var(--sp-border);
          background: linear-gradient(180deg, #ffffff, #f9fcfb);
          box-shadow: var(--sp-shadow-soft);
        }

        .sp-search-wrap input {
          width: 100%;
          min-height: 56px;
          padding: 0 18px;
          border: 1px solid rgba(13,129,130,0.16);
          border-radius: 16px;
          outline: none;
          background: #ffffff;
          color: var(--sp-text);
          font-size: 15px;
          font-family: var(--sp-body);
        }

        .sp-search-wrap input:focus {
          border-color: var(--sp-teal);
          box-shadow: 0 0 0 4px rgba(13,129,130,0.08);
        }

        .sp-search-wrap {
          position: relative;
        }

        .sp-search-suggestions {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          z-index: 30;
          overflow: hidden;
          border: 1px solid rgba(13,129,130,0.16);
          border-radius: 14px;
          background: #ffffff;
          box-shadow: 0 18px 40px rgba(13,129,130,0.16);
        }

        .sp-search-suggestion {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          min-height: 50px;
          padding: 10px 14px;
          border: 0;
          border-bottom: 1px solid rgba(13,129,130,0.09);
          background: #ffffff;
          color: var(--sp-teal-dark);
          text-align: left;
          cursor: pointer;
          font-family: var(--sp-body);
        }

        .sp-search-suggestion:last-child {
          border-bottom: 0;
        }

        .sp-search-suggestion:hover,
        .sp-search-suggestion:focus-visible {
          background: #f2f8f7;
          outline: none;
        }

        .sp-search-suggestion-title {
          font-size: 14px;
          font-weight: 800;
          line-height: 1.3;
        }

        .sp-search-suggestion-category {
          flex-shrink: 0;
          color: #728783;
          font-size: 11px;
          font-weight: 700;
        }

        .sp-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 18px;
        }

        .sp-tabs button {
          min-height: 42px;
          padding: 0 16px;
          border: 1px solid rgba(13,129,130,0.14);
          border-radius: 999px;
          background: #ffffff;
          color: var(--sp-teal-mid);
          font-size: 13px;
          font-weight: 800;
          font-family: var(--sp-body);
          cursor: pointer;
          transition: all .22s ease;
        }

        .sp-tabs button:hover,
        .sp-tabs button.active {
          border-color: var(--sp-teal);
          background: var(--sp-teal);
          color: #ffffff;
        }

        .sp-mobile-filter {
          display: none;
        }

        .sp-results-meta {
          margin-top: 16px;
          color: #728783;
          font-size: 13px;
          line-height: 1.5;
        }

        .sp-results-meta strong {
          color: var(--sp-teal-dark);
        }

        /* GRID */
        .sp-grid-section {
          padding-top: 32px;
          background: #f7fbfa;
          border-top: 1px solid var(--sp-border);
        }

        .sp-directory-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 28px;
        }

        .sp-directory-kicker {
          display: block;
          margin-bottom: 8px;
          color: var(--sp-teal);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .sp-directory-heading h2 {
          margin: 0;
          color: var(--sp-teal-dark);
          font-family: var(--sp-display);
          font-size: clamp(30px, 4vw, 46px);
          font-weight: 400;
          line-height: 1.08;
        }

        .sp-directory-heading p {
          max-width: 420px;
          margin: 0;
          color: var(--sp-teal-mid);
          font-size: 14px;
          line-height: 1.65;
        }

        .sp-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .sp-card {
          position: relative;
          display: block;
          color: inherit;
          text-decoration: none;
          min-height: 430px;
          overflow: hidden;
          border-radius: 30px;
          background: #ffffff;
          border: 1px solid var(--sp-border);
          box-shadow: var(--sp-shadow-soft);
          transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
        }

        .sp-card:hover {
          transform: translateY(-8px);
          border-color: rgba(215,181,109,0.34);
          box-shadow: 0 30px 70px rgba(13,129,130,0.14);
        }

        .sp-card-featured {
          grid-column: span 2;
          min-height: 470px;
        }

        .sp-card-tall {
          min-height: 490px;
        }

        .sp-card-image,
        .sp-card-image img,
        .sp-card-overlay {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .sp-card-image img {
          object-fit: cover;
          transition: transform .55s ease;
        }

        .sp-card:hover .sp-card-image img {
          transform: scale(1.08);
        }

        .sp-card-overlay {
          background:
            linear-gradient(180deg, rgba(13,129,130,0.06) 0%, rgba(13,129,130,0.88) 78%),
            linear-gradient(145deg, transparent 35%, rgba(13,129,130,0.18) 100%);
        }

        .sp-card-body {
          position: absolute;
          inset: auto 0 0 0;
          z-index: 2;
          padding: 24px;
          color: #ffffff;
          transform: translateY(8px);
          transition: transform .28s ease;
        }

        .sp-card:hover .sp-card-body {
          transform: translateY(0);
        }

        .sp-card-meta span {
          display: inline-flex;
          align-items: center;
          padding: 7px 12px;
          border-radius: 999px;
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.16);
          color: #ffffff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .sp-card h3 {
          margin: 14px 0 0;
          color: #ffffff;
          font-family: var(--sp-display);
          font-size: 31px;
          line-height: 1.08;
          letter-spacing: -0.02em;
        }

        .sp-card p {
          max-width: 92%;
          margin: 12px 0 0;
          color: rgba(255,255,255,0.82);
          font-size: 14px;
          line-height: 1.72;
        }

        .sp-card-link {
          display: inline-flex;
          align-items: center;
          margin-top: 18px;
          color: var(--sp-amber);
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: border-color .22s ease;
        }

        .sp-card-link:hover {
          border-color: var(--sp-amber);
        }

        /* CTA */
        .sp-cta {
          padding: 92px 0;
          background: #0D8182;
        }

        .sp-cta-inner {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 44px;
          align-items: center;
        }

        .sp-cta p {
          max-width: 700px;
          margin: 18px 0 0;
          color: rgba(255,255,255,0.78);
          font-size: 16px;
          line-height: 1.8;
        }

        .sp-cta h2 {
          color: #ffffff;
        }

        .sp-cta-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        /* RESPONSIVE */
        @media (max-width: 1180px) {
          .sp-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .sp-card-featured {
            grid-column: span 1;
          }

        }

        @media (max-width: 980px) {

        }

        @media (max-width: 768px) {
          .sp-section {
            padding: 52px 0;
          }

          .sp-container {
            width: calc(100% - 32px);
          }

          .sp-hero {
            min-height: auto;
            border-bottom: 6px solid var(--sp-amber);
          }

          .sp-hero-media img {
            display: none;
          }

          .sp-hero-overlay {
            background: #0D8182;
          }

          .sp-hero-grid {
            display: none;
          }

          .sp-hero-copy h1 {
            font-size: clamp(36px, 10vw, 48px);
            line-height: 1.04;
            letter-spacing: -0.03em;
          }

          .sp-hero-copy p {
            font-size: 15px;
            line-height: 1.65;
          }

          .sp-cta h2 {
            font-size: 34px;
            line-height: 1.08;
          }

          .sp-filters-section {
            padding: 28px 0;
            background: var(--sp-amber-light);
            border-bottom: 1px solid rgba(215, 181, 109, 0.32);
          }

          .sp-filter-shell {
            box-shadow: none;
            background: #ffffff;
          }

          .sp-tabs {
            display: none;
          }

          .sp-mobile-filter {
            display: block;
            margin-top: 14px;
          }

          .sp-mobile-filter label {
            display: block;
            margin-bottom: 7px;
            color: var(--sp-teal-dark);
            font-size: 12px;
            font-weight: 800;
          }

          .sp-mobile-filter select {
            width: 100%;
            min-height: 50px;
            padding: 0 42px 0 15px;
            border: 1px solid rgba(13,129,130,0.2);
            border-radius: 12px;
            outline: none;
            background: #ffffff;
            color: var(--sp-teal-dark);
            font-family: var(--sp-body);
            font-size: 14px;
            font-weight: 700;
          }

          .sp-grid-section {
            padding: 44px 0 56px;
            background: #f4f9f8;
          }

          .sp-directory-heading {
            display: block;
            margin-bottom: 22px;
            padding-left: 13px;
            border-left: 4px solid var(--sp-amber);
          }

          .sp-directory-heading h2 {
            font-size: 31px;
          }

          .sp-directory-heading p {
            margin-top: 8px;
            font-size: 13px;
          }

          .sp-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .sp-card,
          .sp-card-featured,
          .sp-card-tall {
            min-height: 0;
            display: grid;
            grid-template-columns: 116px minmax(0, 1fr);
            overflow: hidden;
            border-radius: 18px;
            background: #ffffff;
            box-shadow: 0 8px 24px rgba(13, 129, 130, 0.07);
          }

          .sp-card-image,
          .sp-card-image img,
          .sp-card-overlay {
            position: relative;
            inset: auto;
            width: 100%;
            height: 100%;
          }

          .sp-card-image {
            min-height: 154px;
          }

          .sp-card-image img {
            position: absolute;
            inset: 0;
            object-position: center;
          }

          .sp-card-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(90deg, rgba(13,129,130,0.04), rgba(13,129,130,0.18));
          }

          .sp-card-body {
            position: relative;
            inset: auto;
            display: flex;
            min-width: 0;
            flex-direction: column;
            justify-content: center;
            padding: 17px 16px;
            color: var(--sp-text);
            transform: none;
          }

          .sp-card-meta span {
            padding: 4px 8px;
            color: var(--sp-teal);
            background: var(--sp-teal-light);
            border: 0;
            font-size: 9px;
          }

          .sp-card h3 {
            margin-top: 8px;
            color: var(--sp-teal-dark);
            font-size: 21px;
            line-height: 1.08;
          }

          .sp-card p {
            display: -webkit-box;
            max-width: 100%;
            margin-top: 7px;
            overflow: hidden;
            color: var(--sp-teal-mid);
            font-size: 11px;
            line-height: 1.45;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
          }

          .sp-card-link {
            margin-top: 9px;
            color: var(--sp-teal);
            font-size: 11px;
          }

          .sp-card:hover,
          .sp-card:hover .sp-card-body {
            transform: none;
          }

          .sp-card:hover .sp-card-image img {
            transform: none;
          }

          .sp-cta {
            padding: 58px 0;
            border-top: 6px solid var(--sp-amber);
          }

          .sp-cta-actions {
            width: 100%;
            flex-direction: column;
          }

          .sp-cta-actions .sp-btn {
            width: 100%;
          }
        }

        @media (max-width: 560px) {
          .sp-search-suggestions {
            border-radius: 12px;
          }

          .sp-search-suggestion {
            min-height: 48px;
            padding: 10px 12px;
          }

          .sp-search-suggestion-title {
            font-size: 13.5px;
          }

          .sp-search-suggestion-category {
            font-size: 10px;
          }

          .sp-hero-inner {
            padding: 62px 0 48px;
          }

          .sp-filter-shell {
            padding: 16px;
            border-radius: 22px;
          }

          .sp-tabs {
            gap: 8px;
          }

          .sp-tabs button {
            width: auto;
            font-size: 12px;
            min-height: 40px;
            padding: 0 14px;
          }



          .sp-search-wrap input {
            min-height: 50px;
          }
        }
        @media (max-width: 980px) {
          .sp-cta-inner {
            grid-template-columns: 1fr;
          }

          .sp-hero {
            min-height: 500px;
          }

          .sp-hero-inner {
            padding: 72px 0 64px;
          }

          .sp-hero-copy h1 {
            font-size: clamp(38px, 5.5vw, 54px);
          }
        }

        /* =====================================================
           MOBILE SHORT HERO + DIRECT DIRECTORY
           Keep a compact hero, remove extra supporting sections
           ===================================================== */
        @media (max-width: 768px) {

          .sp-hero {
            display: flex !important;
            min-height: 220px !important;
            height: auto !important;
            border-bottom: 4px solid var(--sp-amber) !important;
          }

          .sp-hero-inner {
            padding: 30px 0 26px !important;
          }

          .sp-hero-copy {
            max-width: 100% !important;
          }

          .sp-eyebrow {
            margin-bottom: 12px !important;
            padding: 7px 11px !important;
            font-size: 10px !important;
          }

          .sp-hero-copy h1 {
            max-width: 100% !important;
            font-size: 32px !important;
            line-height: 1.06 !important;
          }

          .sp-hero-copy h1 span {
            margin-top: 6px !important;
          }

          .sp-hero-copy > p,
          .sp-hero-summary,


          .sp-filters-section {
            padding: 18px 0 14px !important;
            margin: 0 !important;
            background: #ffffff !important;
            border-top: 0 !important;
          }

          .sp-filter-shell {
            margin-top: 0 !important;
          }

          .sp-grid-section {
            padding-top: 22px !important;
          }
        }

        @media (max-width: 768px) {
          .sp-hero {
            min-height: auto;
          }

          .sp-hero-inner {
            padding: 62px 0 48px;
          }

          .sp-hero-copy h1 {
            font-size: clamp(36px, 10vw, 48px);
          }

          .sp-hero-copy p {
            font-size: 14px;
            line-height: 1.7;
          }

          .sp-hero-summary {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
            margin-top: 24px;
          }

          .sp-hero-summary > div {
            min-height: auto;
            padding: 13px 10px;
            border-radius: 13px;
          }

          .sp-hero-summary strong {
            font-size: 22px;
          }

          .sp-hero-summary span {
            margin-top: 6px;
            font-size: 8px;
            letter-spacing: 0.04em;
          }
        }

      `}</style>
    </>
  );
}
