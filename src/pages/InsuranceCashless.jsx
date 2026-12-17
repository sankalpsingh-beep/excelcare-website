import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  FileCheck2,
  HeartHandshake,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import ContactFooter from "../components/home/ContactFooter";
import insuranceHero from "../assets/images/Insurance/insurance-hero.jpg";
import cashlessSupport from "../assets/images/Insurance/cashless-support.jpg";
import insuranceDesk from "../assets/images/Insurance/insurance-desk.jpg";

const groups = [
  {
    id: "tpa",
    label: "Insurance / TPA Companies",
    partners: [
      "ICICI Lombard General Insurance",
      "Medi-Assist",
      "United Health Care",
      "Reliance General Insurance",
      "Vipul MedCorp",
      "Heritage Health",
      "HDFC Ergo",
      "Dedicated Health Services",
      "Raksha",
      "Health India Insurance TPA",
      "Universal SOMPO General Insurance",
      "Safeway Insurance TPA",
      "Good Health Plan",
      "Family Health Plan",
      "MedSave",
      "Health Insurance TPA",
      "Paramount Health TPA",
      "Manipal Cigna TTK",
      "Vidal Health Insurance TPA",
      "Genins India Insurance TPA",
    ],
  },
  {
    id: "public",
    label: "Government / Public Sector Insurance Companies",
    partners: [
      "The New India Assurance Co",
      "National Indian Insurance Co",
      "The oriental Insurance Co",
      "United India Insurance Co",
    ],
  },
  {
    id: "private",
    label: "Private Sector Insurance Companies",
    partners: [
      "HDFC Ergo General Insurance",
      "Universal Sompo General Insurance",
      "Reliance General Insurance",
      "ICICI Lombard General Insurance",
      "Manipal Cigna TTK",
      "Genins India Insurance TPA",
      "Future Generali Insurance Company",
    ],
  },
];

const steps = [
  ["01", "Share policy details", "Provide your insurance card, ID, policy information and admission advice."],
  ["02", "Eligibility verification", "Our desk checks policy status and cashless eligibility with the insurer or TPA."],
  ["03", "Pre-authorisation", "Clinical records and the estimated treatment cost are submitted for approval."],
  ["04", "Admission support", "Once approved, our team guides you through admission and settlement."],
];

const documents = [
  "Valid insurance or TPA card",
  "Government-issued photo ID",
  "Doctor’s admission recommendation",
  "Previous medical records",
  "Policy number or employee ID",
  "Insurer-specific documents",
];

function PartnerCard({ name, index }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="ic-partner-card">
      <div className="ic-logo">{initials}</div>
      <div>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <h3>{name}</h3>
        <p>Cashless coordination available</p>
      </div>
      <CheckCircle2 className="ic-check" size={16} />
    </article>
  );
}


export default function InsuranceCashless() {
  const [activeGroup, setActiveGroup] = useState("all");
  const [query, setQuery] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);

  const allPartners = useMemo(() => {
    return groups.flatMap((group) =>
      group.partners.map((name) => ({
        name,
        group: group.id,
        category: group.label,
      }))
    );
  }, []);

  const visiblePartners = useMemo(() => {
    const term = query.trim().toLowerCase();

    return allPartners.filter((partner) => {
      const categoryMatch =
        activeGroup === "all" || partner.group === activeGroup;
      const textMatch =
        !term ||
        partner.name.toLowerCase().includes(term) ||
        partner.category.toLowerCase().includes(term);

      return categoryMatch && textMatch;
    });
  }, [activeGroup, allPartners, query]);

  return (
    <>

      <main className="ic-page">
        <section className="ic-hero">
          <img src={insuranceHero} alt="Excelcare insurance assistance" />
          <div className="ic-hero-overlay" />
          <div className="ic-grid-pattern" />

          <div className="ic-container ic-hero-inner">
            <div className="ic-hero-copy">
              <div className="ic-eyebrow">
                <ShieldCheck size={14} />
                Cashless Insurance Support
              </div>

              <h1>
                Your treatment matters.
                <em> We simplify the paperwork.</em>
              </h1>

              <p>
                Excelcare Hospital has tie-ups with the following Insurance and
                TPA companies. New partners are constantly being added. If your
                insurance is not listed below, our insurance desk can help you
                verify the latest empanelment status.
              </p>

              <a href="#insurance-partners" className="ic-inline-listing-jump">
                View Insurance Partners
                <ArrowRight size={15} />
              </a>

              <div className="ic-actions">
                <a href="#insurance-partners" className="ic-btn-primary">
                  Find Your Insurance
                  <ArrowRight size={17} />
                </a>

                <button
                  type="button"
                  className="ic-btn-ghost ic-call-trigger"
                  onClick={() => setPhoneOpen(true)}
                >
                  <Phone size={17} />
                  Call Insurance Desk
                </button>
              </div>

              <div className="ic-live-note">
                <span />
                New ones are constantly being added.
              </div>
            </div>

            <div className="ic-visual">
              <div className="ic-photo-card">
                <img src={insuranceDesk} alt="Excelcare insurance help desk" />
                <div>
                  <span>Excelcare Insurance Desk</span>
                  <strong>Guidance when you need it</strong>
                </div>
              </div>

              <div className="ic-floating ic-floating-main">
                <div className="ic-floating-icon">
                  <HeartHandshake size={26} />
                </div>
                <div>
                  <span>Dedicated support</span>
                  <strong>Insurance assistance</strong>
                  <p>From verification to settlement</p>
                </div>
              </div>

              <div className="ic-floating ic-floating-count">
                <strong>{allPartners.length}+</strong>
                <span>Listed partners</span>
              </div>

              <div className="ic-floating ic-floating-status">
                <ShieldCheck size={20} />
                <div>
                  <strong>Cashless</strong>
                  <span>Subject to approval</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ic-contact-strip">
          <div className="ic-container">
            <div>
              <span className="ic-contact-icon"><Phone size={18} /></span>
              <p>
                <small>Insurance helpline</small>
                <button
                  type="button"
                  className="ic-btn-primary ic-strip-call ic-call-trigger"
                  onClick={() => setPhoneOpen(true)}
                >
                  <Phone size={16} />
                  Call Insurance Desk
                </button>
              </p>
            </div>
            <div>
              <span className="ic-contact-icon"><Mail size={18} /></span>
              <p><small>Email support</small><a href="mailto:ins.excelcare@gmail.com">ins.excelcare@gmail.com</a></p>
            </div>
            <div>
              <span className="ic-contact-icon"><Building2 size={18} /></span>
              <p><small>In-person assistance</small><strong>Hospital insurance desk</strong></p>
            </div>
          </div>
        </section>

        <section className="ic-section ic-intro">
          <div className="ic-container ic-intro-grid">
            <div className="ic-intro-image">
              <img src={cashlessSupport} alt="Patient receiving insurance assistance" />
              <div className="ic-image-badge">
                <Sparkles size={18} />
                <p><strong>Patient-first support</strong>Clear guidance at every stage</p>
              </div>
            </div>

            <div className="ic-intro-copy">
              <div className="ic-eyebrow ic-eyebrow-dark">Cashless Hospitalisation</div>
              <h2>Less confusion.<em> More confidence.</em></h2>
              <p>
                Our insurance desk helps patients understand the cashless
                process, required documents, approval status and settlement
                steps. Cashless treatment remains subject to policy terms and
                insurer or TPA approval.
              </p>

              <div className="ic-feature-grid">
                {[
                  "Policy and eligibility verification",
                  "Pre-authorisation assistance",
                  "Insurer and TPA coordination",
                  "Final billing guidance",
                ].map((item, index) => (
                  <div key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="ic-section ic-directory" id="insurance-partners">
          <div className="ic-bg-word">CASHLESS</div>

          <div className="ic-container">
            <div className="ic-heading">
              <div>
                <div className="ic-eyebrow ic-eyebrow-dark">Network Directory</div>
                <h2>Insurance and TPA<em> partners.</em></h2>
              </div>
              <p>
                Search the list below to see whether your insurance or TPA is
                currently listed with Excelcare Hospital. If your insurance is
                not listed, call 080 4905 8888 or email
                ins.excelcare@gmail.com.
              </p>
            </div>

            <div className="ic-directory-panel">
              <div className="ic-toolbar">
                <div className="ic-search">
                  <Search size={18} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search insurance or TPA name"
                  />
                  {query && (
                    <button onClick={() => setQuery("")} aria-label="Clear search">
                      <X size={16} />
                    </button>
                  )}
                </div>

                <div className="ic-tabs">
                  <button
                    className={activeGroup === "all" ? "active" : ""}
                    onClick={() => setActiveGroup("all")}
                  >
                    All <span>{allPartners.length}</span>
                  </button>

                  {groups.map((group) => (
                    <button
                      key={group.id}
                      className={activeGroup === group.id ? "active" : ""}
                      onClick={() => setActiveGroup(group.id)}
                    >
                      {group.label} <span>{group.partners.length}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ic-result-bar">
                <span>
                  Showing <strong>{visiblePartners.length}</strong> partners
                </span>

                <button onClick={() => setHelpOpen(true)}>
                  My insurance is not listed
                  <ChevronRight size={14} />
                </button>
              </div>

              {visiblePartners.length ? (
                <div className="ic-partner-grid">
                  {visiblePartners.map((partner, index) => (
                    <PartnerCard
                      key={`${partner.group}-${partner.name}`}
                      name={partner.name}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="ic-empty">
                  <CircleHelp size={34} />
                  <h3>No matching partner found</h3>
                  <p>Contact our insurance desk to verify your policy directly.</p>
                  <button
                    type="button"
                    className="ic-btn-primary ic-empty-call ic-call-trigger"
                    onClick={() => setPhoneOpen(true)}
                  >
                    <Phone size={16} />
                    Call Insurance Desk
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="ic-section ic-process">
          <div className="ic-container">
            <div className="ic-heading ic-heading-light">
              <div>
                <div className="ic-eyebrow">How It Works</div>
                <h2>A guided path from<em> verification to approval.</em></h2>
              </div>
              <p>
                Our team coordinates the documentation and communication needed
                for your cashless request.
              </p>
            </div>

            <div className="ic-process-grid">
              {steps.map(([number, title, description]) => (
                <article key={number}>
                  <strong>{number}</strong>
                  <span className="ic-line" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ic-section ic-documents">
          <div className="ic-container ic-document-grid">
            <div>
              <div className="ic-eyebrow ic-eyebrow-dark">Before You Visit</div>
              <h2>Keep these documents<em> ready.</em></h2>
              <p>
                Bringing complete documentation can reduce delays during
                verification and pre-authorisation.
              </p>

              <div className="ic-document-list">
                {documents.map((document, index) => (
                  <div key={document}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{document}</p>
                    <FileCheck2 size={18} />
                  </div>
                ))}
              </div>
            </div>

            <aside className="ic-help-card">
              <ShieldCheck size={34} />
              <span>Need assistance?</span>
              <h3>Speak with our insurance desk before admission.</h3>
              <p>
                Our team can explain the required documents and guide you
                through the approval process.
              </p>

              <button
                type="button"
                className="ic-btn-primary ic-help-call ic-call-trigger"
                onClick={() => setPhoneOpen(true)}
              >
                <Phone size={17} />
                Call Insurance Desk
              </button>

              <a href="mailto:ins.excelcare@gmail.com" className="ic-email">
                ins.excelcare@gmail.com
              </a>

              <small>
                Cashless approval is issued by the insurer or TPA and remains
                subject to policy terms, exclusions and authorisation.
              </small>
            </aside>
          </div>
        </section>


      </main>

      {helpOpen && (
        <div className="ic-modal-backdrop" onClick={() => setHelpOpen(false)}>
          <div className="ic-modal" onClick={(event) => event.stopPropagation()}>
            <button className="ic-modal-close" onClick={() => setHelpOpen(false)}>
              <X size={19} />
            </button>

            <CircleHelp size={31} />
            <span>Insurance verification support</span>
            <h2>Your insurer may still be supported.</h2>
            <p>
              Our network is updated regularly. Contact the insurance desk with
              your insurer name and policy details so the team can verify the
              latest empanelment status.
            </p>

            <div>
              <a href="tel:08049058888"><Phone size={15} />080 4905 8888</a>
              <a href="mailto:ins.excelcare@gmail.com"><Mail size={15} />Email Insurance Desk</a>
            </div>
          </div>
        </div>
      )}


      {phoneOpen && (
        <div
          className="ic-modal-backdrop"
          onClick={() => setPhoneOpen(false)}
          role="presentation"
        >
          <div
            className="ic-phone-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="insurance-phone-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="ic-modal-close"
              onClick={() => setPhoneOpen(false)}
              aria-label="Close phone number"
            >
              <X size={20} />
            </button>

            <div className="ic-phone-modal-icon">
              <Phone size={28} />
            </div>

            <span>Excelcare Insurance Desk</span>
            <h2 id="insurance-phone-title">Call our insurance support team</h2>
            <p>
              For cashless insurance and TPA assistance, contact:
            </p>

            <a href="tel:08049058888" className="ic-phone-number">
              080 4905 8888
            </a>

            <a href="tel:08049058888" className="ic-btn-primary ic-phone-call-now">
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </div>
      )}

      <ContactFooter />

      <style>{`
       :root {
  --ic-teal: #0d8182;
  --ic-dark: #0d8182;
  --ic-deep: #0a6668;
  --ic-light: #E8F5F3;
  --ic-amber: #d7b56d;
  --ic-text: #0a4f50;
  --ic-body: #4A6B67;
  --ic-border: rgba(13, 129, 130, .16);
  --ic-display: "DM Serif Display", serif;
  --ic-font: "DM Sans", sans-serif;
}

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        .ic-page { overflow: hidden; background: #fff; }
        .ic-container { width: min(1200px, calc(100% - 48px)); margin: auto; }
        .ic-section { padding: 100px 0; }

        .ic-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          color: var(--ic-amber);
          font: 800 12px/1.2 var(--ic-font);
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        .ic-eyebrow-dark { color: var(--ic-teal); }

        .ic-btn-primary,
        .ic-btn-ghost {
          min-height: 50px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 24px;
          border-radius: 999px;
          color: #fff;
          font: 800 13px/1 var(--ic-font);
          text-decoration: none;
          transition: .22s ease;
        }

        .ic-btn-primary {
          background: var(--ic-amber);
          box-shadow: 0 15px 35px rgba(244,161,53,.28);
        }

        .ic-btn-ghost {
          border: 1px solid rgba(255,255,255,.28);
          background: rgba(255,255,255,.08);
          backdrop-filter: blur(12px);
        }

        .ic-btn-primary:hover,
        .ic-btn-ghost:hover { transform: translateY(-3px); }

        .ic-hero {
          position: relative;
          min-height: 690px;
          display: flex;
          align-items: center;
          background: var(--ic-dark);
        }

        .ic-hero > img,
        .ic-hero-overlay,
        .ic-grid-pattern {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .ic-hero > img { object-fit: cover; }

     .ic-hero-overlay {
  background:
    linear-gradient(
      90deg,
      rgba(10,102,104,.94),
      rgba(13,129,130,.88) 42%,
      rgba(13,129,130,.58)
    ),
    linear-gradient(180deg, transparent, rgba(10,102,104,.42));
}

        .ic-grid-pattern {
          opacity: .15;
          background-image:
            linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
          background-size: 38px 38px;
        }

        .ic-hero-inner {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 430px;
          align-items: center;
          gap: 70px;
          padding: 90px 0;
        }

        .ic-hero-copy h1 {
          max-width: 720px;
          margin: 0;
          color: #fff;
          font: 400 clamp(47px,5.5vw,74px)/.99 var(--ic-display);
          letter-spacing: -.035em;
        }

        .ic-hero-copy h1 em {
          display: block;
          margin-top: 12px;
          color: var(--ic-amber);
          font-style: italic;
        }

        .ic-hero-copy > p {
          max-width: 610px;
          margin: 26px 0 0;
          color: rgba(255,255,255,.75);
          font: 400 15px/1.8 var(--ic-font);
        }

        .ic-actions { display: flex; flex-wrap: wrap; gap: 13px; margin-top: 34px; }
        .ic-live-note {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 28px;
          color: rgba(255,255,255,.6);
          font: 700 13px/1.3 var(--ic-font);
        }

        .ic-live-note span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #70ddb7;
          box-shadow: 0 0 0 6px rgba(112,221,183,.14);
        }

        .ic-visual { position: relative; min-height: 480px; }

        .ic-photo-card {
          position: absolute;
          top: 28px;
          right: 0;
          width: 83%;
          height: 410px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 30px;
          box-shadow: 0 35px 90px rgba(0,0,0,.34);
        }

        .ic-photo-card img { width: 100%; height: 100%; object-fit: cover; }

        .ic-photo-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 45%, rgba(13,129,130,.9));
        }

        .ic-photo-card > div {
          position: absolute;
          z-index: 2;
          left: 24px;
          bottom: 24px;
          color: #fff;
        }

        .ic-photo-card span {
          display: block;
          margin-bottom: 6px;
          color: var(--ic-amber);
          font: 900 11px/1.2 var(--ic-font);
          letter-spacing: 1.3px;
          text-transform: uppercase;
        }

        .ic-photo-card strong { font: 400 23px/1.2 var(--ic-display); }

        .ic-floating {
          position: absolute;
          z-index: 3;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 18px;
          background: rgba(10,102,104,.88);
          color: #fff;
          box-shadow: 0 22px 55px rgba(0,0,0,.25);
          backdrop-filter: blur(16px);
        }

        .ic-floating-main {
          left: -24px;
          bottom: 14px;
          width: 292px;
          display: flex;
          gap: 14px;
          padding: 19px;
        }

        .ic-floating-icon {
          width: 47px;
          height: 47px;
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          border-radius: 13px;
          background: rgba(244,161,53,.15);
          color: var(--ic-amber);
        }

        .ic-floating span {
          display: block;
          color: rgba(255,255,255,.55);
          font: 800 10px/1.2 var(--ic-font);
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .ic-floating-main strong {
          display: block;
          margin: 5px 0;
          font: 800 16px/1.25 var(--ic-font);
        }

        .ic-floating-main p {
          margin: 0;
          color: rgba(255,255,255,.62);
          font: 400 12px/1.6 var(--ic-font);
        }

        .ic-floating-count { top: 0; left: 5px; padding: 17px 20px; }
        .ic-floating-count strong {
          display: block;
          color: var(--ic-amber);
          font: 400 31px/1 var(--ic-display);
        }

        .ic-floating-status {
          top: 174px;
          right: -20px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 14px 16px;
          color: var(--ic-amber);
        }

        .ic-floating-status strong {
          display: block;
          color: #fff;
          font: 800 13px/1.45 var(--ic-font);
        }

        .ic-contact-strip {
          background: #fff;
          border-bottom: 1px solid var(--ic-border);
          box-shadow: 0 12px 40px rgba(15,43,39,.07);
        }

        .ic-contact-strip .ic-container {
          display: grid;
          grid-template-columns: repeat(3,1fr);
        }

        .ic-contact-strip .ic-container > div {
          min-height: 102px;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 22px 28px;
          border-right: 1px solid var(--ic-border);
        }

        .ic-contact-strip .ic-container > div:last-child { border-right: 0; }

        .ic-contact-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          border-radius: 12px;
          background: var(--ic-light);
          color: var(--ic-teal);
        }

        .ic-contact-strip p { margin: 0; }
        .ic-contact-strip small {
          display: block;
          margin-bottom: 5px;
          color: #8a9b98;
          font: 900 10px/1.2 var(--ic-font);
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .ic-contact-strip a,
        .ic-contact-strip strong {
          color: var(--ic-text);
          font: 800 15px/1.4 var(--ic-font);
          text-decoration: none;
        }

        .ic-intro {
          background:
            radial-gradient(circle at 88% 12%, rgba(244,161,53,.1), transparent 20%),
            #f6fbfa;
        }

        .ic-intro-grid {
          display: grid;
          grid-template-columns: .92fr 1.08fr;
          align-items: center;
          gap: 76px;
        }

        .ic-intro-image { position: relative; height: 530px; }
        .ic-intro-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 29px;
          box-shadow: 0 30px 80px rgba(15,43,39,.15);
        }

        .ic-image-badge {
          position: absolute;
          right: -28px;
          bottom: 28px;
          max-width: 260px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 17px 19px;
          border-radius: 17px;
          background: #fff;
          color: var(--ic-amber);
          box-shadow: 0 20px 50px rgba(15,43,39,.18);
        }

        .ic-image-badge p {
          margin: 0;
          color: var(--ic-body);
          font: 400 12px/1.6 var(--ic-font);
        }

        .ic-image-badge strong {
          display: block;
          color: var(--ic-text);
          font-size: 12px;
        }

        .ic-intro h2,
        .ic-heading h2,
        .ic-documents h2 {
          margin: 0;
          color: var(--ic-text);
          font: 400 clamp(37px,4vw,53px)/1.08 var(--ic-display);
        }

        .ic-intro h2 em,
        .ic-heading h2 em,
        .ic-documents h2 em {
          color: var(--ic-amber);
          font-style: italic;
        }

        .ic-intro-copy > p,
        .ic-documents .ic-document-grid > div:first-child > p {
          margin: 21px 0 0;
          color: var(--ic-body);
          font: 400 14px/1.82 var(--ic-font);
        }

        .ic-feature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 11px;
          margin-top: 29px;
        }

        .ic-feature-grid > div {
          min-height: 96px;
          padding: 17px;
          border: 1px solid var(--ic-border);
          border-radius: 15px;
          background: rgba(255,255,255,.82);
          transition: .22s ease;
        }

        .ic-feature-grid > div:hover {
          transform: translateY(-4px);
          border-color: rgba(244,161,53,.35);
          box-shadow: 0 15px 34px rgba(15,43,39,.08);
        }

        .ic-feature-grid span {
          color: var(--ic-amber);
          font: 900 10px/1.2 var(--ic-font);
          letter-spacing: 1.1px;
        }

        .ic-feature-grid p {
          margin: 9px 0 0;
          color: var(--ic-text);
          font: 700 14px/1.55 var(--ic-font);
        }

        .ic-directory { position: relative; background: #fff; }
        .ic-bg-word {
          position: absolute;
          top: 50px;
          right: -45px;
          color: rgba(13,129,130,.035);
          font: 900 120px/1 var(--ic-font);
          letter-spacing: -7px;
          writing-mode: vertical-rl;
        }

        .ic-heading {
          display: grid;
          grid-template-columns: 1fr .7fr;
          align-items: end;
          gap: 58px;
          margin-bottom: 40px;
        }

        .ic-heading > p {
          margin: 0 0 4px;
          color: var(--ic-body);
          font: 400 14px/1.75 var(--ic-font);
        }

        .ic-directory-panel {
          padding: 23px;
          border: 1px solid var(--ic-border);
          border-radius: 27px;
          background: linear-gradient(180deg,#f9fcfb,#fff);
          box-shadow: 0 30px 80px rgba(15,43,39,.08);
        }

        .ic-toolbar {
          display: flex;
          justify-content: space-between;
          gap: 18px;
          padding-bottom: 21px;
          border-bottom: 1px solid var(--ic-border);
        }

        .ic-search {
          width: min(390px,100%);
          height: 49px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 15px;
          border: 1px solid var(--ic-border);
          border-radius: 14px;
          background: #fff;
          color: var(--ic-teal);
        }

        .ic-search input {
          width: 100%;
          border: 0;
          outline: 0;
          color: var(--ic-text);
          font: 400 12px/1 var(--ic-font);
        }

        .ic-search button {
          border: 0;
          background: transparent;
          color: #8a9c98;
          cursor: pointer;
        }

        .ic-tabs {
          display: flex;
          gap: 7px;
          overflow-x: auto;
        }

        .ic-tabs button {
          min-height: 41px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          flex: 0 0 auto;
          padding: 0 13px;
          border: 1px solid var(--ic-border);
          border-radius: 999px;
          background: #fff;
          color: var(--ic-body);
          font: 800 12px/1.2 var(--ic-font);
          cursor: pointer;
        }

        .ic-tabs button span {
          min-width: 21px;
          height: 21px;
          display: inline-grid;
          place-items: center;
          padding: 0 5px;
          border-radius: 999px;
          background: var(--ic-light);
          color: var(--ic-teal);
          font-size: 8px;
        }

        .ic-tabs button.active {
          border-color: var(--ic-teal);
          background: var(--ic-teal);
          color: #fff;
        }

        .ic-tabs button.active span {
          background: rgba(255,255,255,.15);
          color: #fff;
        }

        .ic-result-bar {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 19px 3px 15px;
          color: #829490;
          font: 400 10px/1 var(--ic-font);
        }

        .ic-result-bar strong { color: var(--ic-text); }
        .ic-result-bar button {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          border: 0;
          background: transparent;
          color: var(--ic-teal);
          font: 800 12px/1.2 var(--ic-font);
          cursor: pointer;
        }

        .ic-partner-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 11px;
        }

        .ic-partner-card {
          position: relative;
          min-height: 128px;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px;
          overflow: hidden;
          border: 1px solid var(--ic-border);
          border-radius: 17px;
          background: #fff;
          transition: .23s ease;
        }

        .ic-partner-card:hover {
          transform: translateY(-5px);
          border-color: rgba(244,161,53,.35);
          box-shadow: 0 17px 36px rgba(15,43,39,.09);
        }

        .ic-logo {
          width: 47px;
          height: 47px;
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          border-radius: 13px;
          background: linear-gradient(135deg,var(--ic-dark),var(--ic-teal));
          color: #fff;
          font: 900 10px/1 var(--ic-font);
          letter-spacing: .7px;
        }

        .ic-partner-card span {
          display: block;
          margin-bottom: 5px;
          color: var(--ic-amber);
          font: 900 10px/1.2 var(--ic-font);
        }

        .ic-partner-card h3 {
          margin: 0;
          color: var(--ic-text);
          font: 800 12px/1.4 var(--ic-font);
        }

        .ic-partner-card p {
          margin: 6px 0 0;
          color: #8a9b98;
          font: 400 11px/1.5 var(--ic-font);
        }

        .ic-check {
          position: absolute;
          top: 13px;
          right: 13px;
          color: var(--ic-teal);
        }

        .ic-empty {
          min-height: 290px;
          display: grid;
          place-items: center;
          align-content: center;
          text-align: center;
          color: var(--ic-teal);
        }

        .ic-empty h3 {
          margin: 14px 0 6px;
          color: var(--ic-text);
          font: 400 25px/1.2 var(--ic-display);
        }

        .ic-empty p {
          margin: 0;
          color: var(--ic-body);
          font: 400 12px/1.6 var(--ic-font);
        }

        .ic-empty a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 17px;
          color: var(--ic-teal);
          font: 800 11px/1 var(--ic-font);
          text-decoration: none;
        }

        .ic-process {
          background:
            radial-gradient(circle at 14% 15%,rgba(244,161,53,.1),transparent 22%),
            linear-gradient(135deg,#0a6668,#0d8182 58%,#0d8182);
        }

        .ic-heading-light h2 { color: #fff; }
        .ic-heading-light > p { color: rgba(255,255,255,.62); }

        .ic-process-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 15px;
        }

        .ic-process-grid article {
          min-height: 300px;
          padding: 27px 23px;
          border: 1px solid rgba(255,255,255,.11);
          border-radius: 21px;
          background: rgba(255,255,255,.055);
          backdrop-filter: blur(12px);
          transition: .23s ease;
        }

        .ic-process-grid article:hover {
          transform: translateY(-7px);
          border-color: rgba(244,161,53,.32);
          background: rgba(255,255,255,.085);
        }

        .ic-process-grid article > strong {
          color: var(--ic-amber);
          font: 400 46px/1 var(--ic-display);
        }

        .ic-line {
          display: block;
          width: 44%;
          height: 2px;
          margin: 21px 0;
          background: var(--ic-amber);
        }

        .ic-process-grid h3 {
          margin: 0;
          color: #fff;
          font: 400 22px/1.2 var(--ic-display);
        }

        .ic-process-grid p {
          margin: 13px 0 0;
          color: rgba(255,255,255,.64);
          font: 400 13px/1.72 var(--ic-font);
        }

        .ic-documents { background: #f6fbfa; }
        .ic-document-grid {
          display: grid;
          grid-template-columns: 1fr .78fr;
          align-items: center;
          gap: 70px;
        }

        .ic-document-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 27px;
        }

        .ic-document-list > div {
          min-height: 70px;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 11px;
          padding: 13px 14px;
          border: 1px solid var(--ic-border);
          border-radius: 14px;
          background: #fff;
        }

        .ic-document-list span {
          color: var(--ic-amber);
          font: 900 10px/1.2 var(--ic-font);
        }

        .ic-document-list p {
          margin: 0;
          color: var(--ic-text);
          font: 700 12px/1.55 var(--ic-font);
        }

        .ic-document-list svg { color: var(--ic-teal); }

        .ic-help-card {
          padding: 38px;
          border-radius: 27px;
          background: linear-gradient(145deg,#0a6668,#0d8182 58%,#0d8182);
          color: #fff;
          box-shadow: 0 30px 70px rgba(15,43,39,.2);
        }

        .ic-help-card > svg { color: var(--ic-amber); }
        .ic-help-card > span {
          display: block;
          margin-top: 24px;
          color: var(--ic-amber);
          font: 900 10px/1.2 var(--ic-font);
          letter-spacing: 1.3px;
          text-transform: uppercase;
        }

        .ic-help-card h3 {
          margin: 10px 0 0;
          font: 400 31px/1.1 var(--ic-display);
        }

        .ic-help-card > p {
          margin: 17px 0 24px;
          color: rgba(255,255,255,.67);
          font: 400 12px/1.72 var(--ic-font);
        }

        .ic-help-card .ic-btn-primary { width: 100%; }
        .ic-email {
          display: block;
          margin-top: 14px;
          color: #fff;
          font: 700 13px/1.3 var(--ic-font);
          text-align: center;
          text-decoration: none;
        }

        .ic-help-card small {
          display: block;
          margin-top: 25px;
          padding-top: 19px;
          border-top: 1px solid rgba(255,255,255,.12);
          color: rgba(255,255,255,.43);
          font: 400 10px/1.65 var(--ic-font);
        }

        .ic-cta {
          position: relative;
          min-height: 380px;
          display: flex;
          align-items: center;
        }

        .ic-cta > img,
        .ic-cta-overlay {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .ic-cta > img { object-fit: cover; }
        .ic-cta-overlay { background: linear-gradient(90deg,rgba(10,102,104,.94),rgba(26,122,110,.82)); }

        .ic-cta-inner {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 50px;
          padding: 72px 0;
        }

        .ic-cta-inner > div:first-child { max-width: 720px; }
        .ic-cta-inner > div:first-child > span {
          color: var(--ic-amber);
          font: 900 10px/1.2 var(--ic-font);
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .ic-cta h2 {
          margin: 11px 0 0;
          color: #fff;
          font: 400 clamp(35px,4.5vw,53px)/1.05 var(--ic-display);
        }

        .ic-cta p {
          max-width: 620px;
          margin: 17px 0 0;
          color: rgba(255,255,255,.66);
          font: 400 13px/1.7 var(--ic-font);
        }

        .ic-cta-actions { display: flex; flex-direction: column; gap: 10px; }

        .ic-modal-backdrop {
          position: fixed;
          z-index: 9999;
          inset: 0;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(5,22,19,.72);
          backdrop-filter: blur(10px);
        }

        .ic-modal {
          position: relative;
          width: min(500px,100%);
          padding: 37px;
          border-radius: 27px;
          background: #fff;
          box-shadow: 0 35px 100px rgba(0,0,0,.3);
        }

        .ic-modal > svg { color: var(--ic-amber); }
        .ic-modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 37px;
          height: 37px;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 50%;
          background: var(--ic-light);
          color: var(--ic-teal);
          cursor: pointer;
        }

        .ic-modal > span {
          display: block;
          margin-top: 21px;
          color: var(--ic-teal);
          font: 900 10px/1.2 var(--ic-font);
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .ic-modal h2 {
          margin: 9px 0 0;
          color: var(--ic-text);
          font: 400 34px/1.08 var(--ic-display);
        }

        .ic-modal > p {
          margin: 17px 0 0;
          color: var(--ic-body);
          font: 400 12px/1.72 var(--ic-font);
        }

        .ic-modal > div {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
          margin-top: 24px;
        }

        .ic-modal > div a {
          min-height: 47px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 14px;
          border-radius: 999px;
          background: var(--ic-teal);
          color: #fff;
          font: 800 12px/1.2 var(--ic-font);
          text-decoration: none;
        }

        .ic-modal > div a:last-child { background: var(--ic-amber); }


        .ic-call-button {
          border: none;
          cursor: pointer;
          font-family: var(--ic-font);
        }

        .ic-call-revealed {
          min-width: 190px;
          letter-spacing: 0.2px;
        }

        .ic-strip-call {
          min-height: 38px;
          padding: 0 16px;
          margin-top: 4px;
          font-size: 13px;
          box-shadow: none;
        }

        .ic-empty-call {
          margin-top: 18px;
          width: auto;
        }

        .ic-help-call {
          width: 100%;
        }

        .ic-floating-main {
          min-height: 118px;
        }

        .ic-floating-main > div:last-child {
          min-width: 0;
        }

        .ic-floating-main span,
        .ic-floating-main strong,
        .ic-floating-main p,
        .ic-photo-card span,
        .ic-photo-card strong,
        .ic-floating-count span,
        .ic-floating-status span,
        .ic-floating-status strong {
          text-shadow: 0 2px 8px rgba(0,0,0,.28);
        }

        .ic-photo-card > div {
          max-width: calc(100% - 48px);
        }

        .ic-photo-card strong {
          display: block;
          font-size: 27px;
          line-height: 1.15;
        }

        .ic-photo-card span {
          font-size: 12px;
          line-height: 1.3;
        }

        .ic-floating-main span {
          font-size: 11px;
          line-height: 1.3;
        }

        .ic-floating-main strong {
          font-size: 17px;
          line-height: 1.25;
        }

        .ic-floating-main p {
          font-size: 13px;
          line-height: 1.55;
        }

        .ic-floating-count span,
        .ic-floating-status span {
          font-size: 10px;
          line-height: 1.3;
        }

        .ic-floating-status strong {
          font-size: 14px;
          line-height: 1.35;
        }

        @media (max-width: 1100px) {
          .ic-hero-inner { grid-template-columns: 1fr 370px; gap: 40px; }
          .ic-partner-grid { grid-template-columns: repeat(2,1fr); }
          .ic-process-grid { grid-template-columns: repeat(2,1fr); }
          .ic-document-grid { gap: 40px; }
        }

        @media (max-width: 850px) {
          .ic-section { padding: 80px 0; }
          .ic-hero-inner,
          .ic-intro-grid,
          .ic-document-grid,
          .ic-cta-inner { grid-template-columns: 1fr; }

          .ic-visual { width: min(620px,100%); }
          .ic-contact-strip .ic-container { grid-template-columns: 1fr; }
          .ic-contact-strip .ic-container > div {
            min-height: 80px;
            border-right: 0;
            border-bottom: 1px solid var(--ic-border);
          }

          .ic-heading { grid-template-columns: 1fr; gap: 18px; }
          .ic-toolbar { flex-direction: column; }
          .ic-search { width: 100%; }
          .ic-image-badge { right: 14px; }
          .ic-cta-actions { width: min(320px,100%); }
        }

        @media (max-width: 600px) {
          .ic-container { width: calc(100% - 30px); }
          .ic-section { padding: 66px 0; }
          .ic-hero-copy h1 { font-size: clamp(40px,13vw,56px); }
          .ic-actions { flex-direction: column; }
          .ic-actions a { width: 100%; }
          .ic-visual { min-height: 410px; }
          .ic-photo-card { width: 92%; height: 345px; }
          .ic-floating-main { left: 0; width: 264px; }
          .ic-floating-count { left: 0; }
          .ic-floating-status { top: 142px; right: -4px; }
          .ic-intro-image { height: 410px; }
          .ic-feature-grid,
          .ic-partner-grid,
          .ic-process-grid,
          .ic-document-list { grid-template-columns: 1fr; }
          .ic-directory-panel { padding: 15px; border-radius: 20px; }
          .ic-result-bar { flex-direction: column; align-items: flex-start; }
          .ic-process-grid article { min-height: 265px; }
          .ic-help-card { padding: 30px 24px; }
          .ic-cta-actions { width: 100%; }
          .ic-modal { padding: 31px 22px; }
          .ic-modal > div { grid-template-columns: 1fr; }
        }

        @media (max-width: 850px) {
          .ic-hero {
            min-height: auto;
          }

          .ic-hero-inner {
            padding: 72px 0 54px;
          }

          .ic-visual {
            min-height: 520px;
            margin-top: 10px;
          }

          .ic-photo-card {
            position: relative;
            top: auto;
            right: auto;
            width: 100%;
            height: 390px;
          }

          .ic-floating-count {
            top: 18px;
            left: 14px;
          }

          .ic-floating-status {
            top: 108px;
            right: 14px;
          }

          .ic-floating-main {
            left: 18px;
            right: 18px;
            bottom: 0;
            width: auto;
          }

          .ic-toolbar {
            align-items: stretch;
          }

          .ic-tabs {
            padding-bottom: 5px;
          }

          .ic-partner-card h3 {
            font-size: 14px;
          }

          .ic-partner-card p {
            font-size: 12px;
          }
        }

        @media (max-width: 600px) {
          .ic-container {
            width: calc(100% - 24px);
          }

          .ic-hero-inner {
            padding: 54px 0 42px;
          }

          .ic-hero-copy h1 {
            font-size: clamp(38px, 12vw, 52px);
            line-height: 1.02;
          }

          .ic-hero-copy > p {
            font-size: 15px;
            line-height: 1.72;
          }

          .ic-eyebrow {
            font-size: 11px;
            letter-spacing: 1.2px;
          }

          .ic-visual {
            min-height: 500px;
          }

          .ic-photo-card {
            height: 350px;
            border-radius: 22px;
          }

          .ic-photo-card > div {
            left: 18px;
            right: 18px;
            bottom: 18px;
            max-width: none;
          }

          .ic-photo-card strong {
            font-size: 23px;
          }

          .ic-photo-card span {
            font-size: 11px;
          }

          .ic-floating-count {
            top: 14px;
            left: 10px;
          }

          .ic-floating-status {
            top: 98px;
            right: 10px;
          }

          .ic-floating-main {
            left: 10px;
            right: 10px;
            bottom: 0;
            min-height: 124px;
            padding: 17px;
          }

          .ic-floating-main strong {
            font-size: 16px;
          }

          .ic-floating-main p {
            font-size: 12px;
          }

          .ic-contact-strip .ic-container > div {
            align-items: flex-start;
            padding: 18px 8px;
          }

          .ic-contact-strip p {
            width: 100%;
          }

          .ic-strip-call {
            width: 100%;
            max-width: 230px;
          }

          .ic-image-badge {
            left: 12px;
            right: 12px;
            bottom: 12px;
            max-width: none;
          }

          .ic-search input {
            font-size: 14px;
          }

          .ic-tabs button {
            font-size: 12px;
          }

          .ic-result-bar {
            font-size: 12px;
            line-height: 1.5;
          }

          .ic-result-bar button {
            font-size: 12px;
          }

          .ic-partner-card {
            min-height: 120px;
            padding: 16px;
          }

          .ic-partner-card h3 {
            font-size: 14px;
          }

          .ic-partner-card p {
            font-size: 12px;
          }

          .ic-process-grid article {
            min-height: auto;
            padding: 24px 20px;
          }

          .ic-process-grid h3 {
            font-size: 25px;
          }

          .ic-process-grid p {
            font-size: 14px;
          }

          .ic-document-list p {
            font-size: 13px;
          }

          .ic-help-card h3 {
            font-size: 30px;
          }

          .ic-help-card > p {
            font-size: 14px;
          }

          .ic-help-card small {
            font-size: 11px;
          }

          .ic-call-revealed {
            min-width: 0;
            width: 100%;
          }

          .ic-modal h2 {
            font-size: 30px;
          }

          .ic-modal > p {
            font-size: 14px;
          }
        }

        /* Final overlap fix: tablet and mobile hero */
        @media (max-width: 850px) {
          .ic-visual {
            display: flex;
            flex-direction: column;
            gap: 16px;
            min-height: auto;
            margin-top: 12px;
          }

          .ic-photo-card {
            position: relative;
            top: auto;
            right: auto;
            width: 100%;
            height: 390px;
            flex: 0 0 auto;
          }

          .ic-floating-main {
            position: relative;
            left: auto;
            right: auto;
            bottom: auto;
            width: 100%;
            min-height: auto;
            margin: 0;
            padding: 20px;
            background: rgba(6, 96, 104, 0.96);
            box-shadow: 0 18px 42px rgba(6, 96, 104, 0.22);
          }

          .ic-floating-count {
            top: 16px;
            left: 14px;
          }

          .ic-floating-status {
            top: 16px;
            right: 14px;
          }
        }

        @media (max-width: 600px) {
          .ic-visual {
            gap: 12px;
          }

          .ic-photo-card {
            height: 330px;
          }

          .ic-photo-card > div {
            left: 18px;
            right: 18px;
            bottom: 18px;
            max-width: calc(100% - 36px);
          }

          .ic-photo-card strong {
            font-size: 22px;
            line-height: 1.2;
          }

          .ic-floating-main {
            padding: 18px;
            border-radius: 20px;
          }

          .ic-floating-count,
          .ic-floating-status {
            position: absolute;
            top: 12px;
          }

          .ic-floating-count {
            left: 10px;
          }

          .ic-floating-status {
            right: 10px;
          }
        }

        /* Call popup buttons */
        .ic-call-trigger {
          border: none;
          cursor: pointer;
          font-family: var(--ic-font);
        }

        .ic-phone-modal {
          position: relative;
          width: min(460px, 100%);
          padding: 40px 34px 34px;
          border-radius: 28px;
          background: #ffffff;
          text-align: center;
          box-shadow: 0 35px 100px rgba(0, 0, 0, 0.3);
        }

        .ic-phone-modal-icon {
          width: 64px;
          height: 64px;
          display: grid;
          place-items: center;
          margin: 0 auto 20px;
          border-radius: 18px;
          background: var(--ic-light);
          color: var(--ic-teal);
        }

        .ic-phone-modal > span {
          display: block;
          color: var(--ic-teal);
          font: 900 12px/1.3 var(--ic-font);
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .ic-phone-modal h2 {
          margin: 12px 0 0;
          color: var(--ic-text);
          font: 400 34px/1.12 var(--ic-display);
        }

        .ic-phone-modal p {
          margin: 16px 0 8px;
          color: var(--ic-body);
          font: 400 15px/1.65 var(--ic-font);
        }

        .ic-phone-number {
          display: block;
          margin: 8px 0 22px;
          color: var(--ic-teal);
          font: 900 30px/1.2 var(--ic-font);
          text-decoration: none;
          letter-spacing: 0.4px;
        }

        .ic-phone-call-now {
          width: 100%;
        }

        /* Hero overlap fix on all desktop sizes */
        .ic-visual {
          display: grid;
          grid-template-columns: 1fr;
          grid-template-rows: auto auto;
          gap: 18px;
          min-height: 0;
          align-self: stretch;
        }

        .ic-photo-card {
          position: relative;
          top: auto;
          right: auto;
          width: 100%;
          height: 390px;
          grid-row: 1;
        }

        .ic-floating-main {
          position: relative;
          left: auto;
          right: auto;
          bottom: auto;
          width: 100%;
          min-height: 118px;
          grid-row: 2;
          margin: 0;
          background: rgba(6, 96, 104, 0.97);
          border-color: rgba(255, 255, 255, 0.28);
          box-shadow: 0 20px 45px rgba(6, 96, 104, 0.2);
        }

        .ic-floating-count {
          top: 18px;
          left: 18px;
        }

        .ic-floating-status {
          top: 18px;
          right: 18px;
        }

        .ic-photo-card > div {
          left: 26px;
          right: 26px;
          bottom: 24px;
          max-width: calc(100% - 52px);
        }

        .ic-photo-card strong {
          font-size: 30px;
          line-height: 1.16;
        }

        .ic-photo-card span {
          font-size: 13px;
          line-height: 1.35;
        }

        .ic-floating-main span {
          font-size: 12px;
          line-height: 1.35;
        }

        .ic-floating-main strong {
          font-size: 19px;
          line-height: 1.3;
        }

        .ic-floating-main p {
          font-size: 14px;
          line-height: 1.6;
        }

        .ic-floating-count span,
        .ic-floating-status span {
          font-size: 11px;
          line-height: 1.35;
        }

        .ic-floating-status strong {
          font-size: 15px;
        }

        /* Global readability improvements */
        .ic-eyebrow {
          font-size: 12px;
          line-height: 1.3;
        }

        .ic-live-note {
          font-size: 13px;
          line-height: 1.5;
        }

        .ic-contact-strip small {
          font-size: 10px;
          line-height: 1.3;
        }

        .ic-contact-strip a,
        .ic-contact-strip strong {
          font-size: 15px;
        }

        .ic-feature-grid span,
        .ic-partner-card span,
        .ic-document-list span {
          font-size: 10px;
          line-height: 1.3;
        }

        .ic-feature-grid p {
          font-size: 14px;
        }

        .ic-tabs button {
          font-size: 12px;
        }

        .ic-tabs button span {
          font-size: 10px;
        }

        .ic-result-bar,
        .ic-result-bar button {
          font-size: 12px;
          line-height: 1.45;
        }

        .ic-partner-card h3 {
          font-size: 14px;
        }

        .ic-partner-card p {
          font-size: 12px;
          line-height: 1.5;
        }

        .ic-process-grid p {
          font-size: 14px;
          line-height: 1.72;
        }

        .ic-document-list p {
          font-size: 13px;
        }

        .ic-help-card > span {
          font-size: 11px;
        }

        .ic-help-card > p {
          font-size: 14px;
        }

        .ic-help-card small {
          font-size: 11px;
        }

        .ic-modal > span {
          font-size: 11px;
        }

        .ic-modal > p {
          font-size: 14px;
        }

        @media (max-width: 1100px) {
          .ic-hero-inner {
            grid-template-columns: minmax(0, 1fr) minmax(340px, 390px);
            gap: 34px;
          }
        }

        @media (max-width: 850px) {
          .ic-hero-inner {
            grid-template-columns: 1fr;
          }

          .ic-visual {
            width: 100%;
            gap: 14px;
          }

          .ic-photo-card {
            height: 370px;
          }

          .ic-floating-main {
            min-height: auto;
          }
        }

        @media (max-width: 600px) {
          .ic-photo-card {
            height: 320px;
          }

          .ic-photo-card > div {
            left: 18px;
            right: 18px;
            bottom: 18px;
            max-width: calc(100% - 36px);
          }

          .ic-photo-card strong {
            font-size: 23px;
          }

          .ic-photo-card span {
            font-size: 11px;
          }

          .ic-floating-main {
            padding: 18px;
            border-radius: 20px;
          }

          .ic-floating-main strong {
            font-size: 17px;
          }

          .ic-floating-main p {
            font-size: 13px;
          }

          .ic-floating-count,
          .ic-floating-status {
            top: 12px;
          }

          .ic-floating-count {
            left: 10px;
          }

          .ic-floating-status {
            right: 10px;
          }

          .ic-phone-modal {
            padding: 36px 22px 26px;
          }

          .ic-phone-modal h2 {
            font-size: 30px;
          }

          .ic-phone-number {
            font-size: 26px;
          }
        }


        /* Partner tabs full listing fix */
        .ic-toolbar {
          align-items: flex-start;
        }

        .ic-tabs {
          max-width: 100%;
          overflow-x: auto;
          overflow-y: hidden;
          padding-bottom: 8px;
          scrollbar-width: thin;
        }

        .ic-tabs button {
          white-space: nowrap;
        }

        .ic-directory-panel {
          overflow: hidden;
        }

        @media (min-width: 851px) {
          .ic-toolbar {
            display: grid;
            grid-template-columns: minmax(280px, 390px) minmax(0, 1fr);
            align-items: start;
          }

          .ic-tabs {
            justify-content: flex-start;
          }
        }


        /* =========================================================
           FINAL MOBILE COMPACTNESS + HERO FLOATING CARD FIX
           ========================================================= */

        @media (max-width: 600px) {
          /* Reduce overall vertical scroll */
          .ic-section {
            padding: 42px 0 !important;
          }

          .ic-hero-inner {
            padding: 42px 0 30px !important;
          }

          .ic-contact-strip .ic-container > div {
            min-height: 64px !important;
            padding: 14px 16px !important;
          }

          .ic-intro-image {
            height: 270px !important;
          }

          .ic-intro-grid,
          .ic-document-grid {
            gap: 28px !important;
          }

          .ic-heading {
            margin-bottom: 24px !important;
          }

          .ic-directory-panel {
            padding: 12px !important;
          }

          .ic-partner-card {
            min-height: 88px !important;
            padding: 12px !important;
          }

          .ic-process-grid article {
            min-height: 0 !important;
            padding: 18px 16px !important;
          }

          .ic-process-grid article > strong {
            font-size: 34px !important;
          }

          .ic-line {
            margin: 13px 0 !important;
          }

          .ic-document-list > div {
            min-height: 58px !important;
            padding: 10px 12px !important;
          }

          .ic-help-card {
            padding: 24px 20px !important;
          }

          /* Hero visual: shorter and cleaner */
          .ic-visual {
            min-height: 0 !important;
            display: grid !important;
            grid-template-columns: 1fr !important;
            grid-template-rows: auto auto !important;
            gap: 12px !important;
            margin-top: 0 !important;
          }

          .ic-photo-card {
            height: 285px !important;
            width: 100% !important;
            margin: 0 !important;
          }

          .ic-floating-main {
            position: relative !important;
            left: auto !important;
            right: auto !important;
            bottom: auto !important;
            width: 100% !important;
            min-height: 86px !important;
            margin: 0 !important;
            padding: 14px !important;
          }

          /* Put both small cards in a clean 2-column row */
          .ic-floating-count,
          .ic-floating-status {
            position: relative !important;
            top: auto !important;
            right: auto !important;
            left: auto !important;
            bottom: auto !important;
            width: 100% !important;
            min-height: 64px !important;
            padding: 11px 12px !important;
            margin: 0 !important;
            border-radius: 14px !important;
          }

          .ic-visual {
            grid-template-columns: 1fr 1fr !important;
          }

          .ic-photo-card,
          .ic-floating-main {
            grid-column: 1 / -1 !important;
          }

          .ic-floating-count {
            grid-column: 1 !important;
            grid-row: 2 !important;
          }

          .ic-floating-status {
            grid-column: 2 !important;
            grid-row: 2 !important;
          }

          .ic-floating-main {
            grid-row: 3 !important;
          }

          .ic-floating-count strong {
            font-size: 25px !important;
          }

          .ic-floating-count span,
          .ic-floating-status span {
            font-size: 9px !important;
            line-height: 1.2 !important;
          }

          .ic-floating-status {
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
          }

          .ic-floating-status strong {
            font-size: 13px !important;
            line-height: 1.15 !important;
          }
        }

        @media (max-width: 390px) {
          .ic-section {
            padding: 36px 0 !important;
          }

          .ic-photo-card {
            height: 260px !important;
          }

          .ic-floating-count,
          .ic-floating-status {
            min-height: 60px !important;
            padding: 10px !important;
          }

          .ic-floating-count strong {
            font-size: 23px !important;
          }

          .ic-floating-status strong {
            font-size: 12px !important;
          }
        }


        /* =========================================================
           QUICK JUMP TO INSURANCE LISTING
           ========================================================= */
        .ic-top-listing-jump {
          position: absolute;
          z-index: 4;
          top: 28px;
          right: max(24px, calc((100vw - 1200px) / 2));
          min-height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0 16px;
          border: 1px solid rgba(255,255,255,.28);
          border-radius: 999px;
          background: rgba(255,255,255,.13);
          color: #FFFFFF;
          font: 800 11px/1 var(--ic-font);
          text-decoration: none;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-shadow: 0 10px 24px rgba(0,0,0,.12);
        }

        .ic-top-listing-jump:hover {
          background: var(--ic-amber);
          color: #0a6668;
        }

        @media (max-width: 850px) {
          .ic-top-listing-jump {
            top: 16px;
            right: 16px;
            min-height: 38px;
            padding: 0 13px;
            font-size: 10px;
          }
        }

        @media (max-width: 600px) {
          .ic-top-listing-jump {
            position: relative;
            top: auto;
            right: auto;
            width: calc(100% - 24px);
            margin: 14px auto 0;
            min-height: 42px;
            background: rgba(255,255,255,.14);
          }

          .ic-hero-inner {
            padding-top: 28px !important;
          }
        }


        /* =========================================================
           FINAL HERO QUICK-LINK POSITION
           ========================================================= */
        .ic-top-listing-jump {
          display: none !important;
        }

        .ic-inline-listing-jump {
          width: fit-content;
          min-height: 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 18px;
          padding: 0 14px;
          border: 1px solid rgba(255,255,255,.28);
          border-radius: 999px;
          background: rgba(255,255,255,.10);
          color: #FFFFFF;
          font: 800 10.5px/1 var(--ic-font);
          text-decoration: none;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .ic-inline-listing-jump:hover {
          background: rgba(255,255,255,.18);
        }

        @media (max-width: 600px) {
          .ic-inline-listing-jump {
            width: fit-content !important;
            min-height: 36px !important;
            margin-top: 14px !important;
            padding: 0 13px !important;
            font-size: 9.5px !important;
          }

          .ic-actions {
            margin-top: 14px !important;
          }

          .ic-live-note {
            margin-top: 18px !important;
          }
        }

      `}</style>
    </>
  );
}
