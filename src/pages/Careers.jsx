import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../components/home/ContactFooter";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

const departments = [
  "All Departments",
  "Medical",
  "Nursing",
  "Allied Health",
  "Administration",
  "Operations",
];

const jobs = [
  {
    id: 1,
    title: "Consultant – General Medicine",
    department: "Medical",
    location: "Banashankari, Bangalore",
    type: "Full-time",
    experience: "5+ years",
    qualification: "MD / DNB in General Medicine",
    description:
      "Provide comprehensive medical care, manage inpatient and outpatient consultations, and collaborate with multidisciplinary teams.",
  },
  {
    id: 2,
    title: "Staff Nurse – ICU",
    department: "Nursing",
    location: "Banashankari, Bangalore",
    type: "Full-time",
    experience: "2–5 years",
    qualification: "GNM / B.Sc Nursing",
    description:
      "Deliver high-quality critical care nursing, monitor patient progress, and support ICU doctors during emergency interventions.",
  },
  {
    id: 3,
    title: "Operation Theatre Technician",
    department: "Allied Health",
    location: "Banashankari, Bangalore",
    type: "Full-time",
    experience: "2+ years",
    qualification: "Diploma / B.Sc in OT Technology",
    description:
      "Prepare operation theatres, maintain sterile protocols, and assist surgeons and nursing teams during procedures.",
  },
  {
    id: 4,
    title: "Front Office Executive",
    department: "Administration",
    location: "Banashankari, Bangalore",
    type: "Full-time",
    experience: "1–3 years",
    qualification: "Any graduate",
    description:
      "Support patient registration, appointment scheduling, enquiry management, billing coordination, and front-desk operations.",
  },
  {
    id: 5,
    title: "Pharmacist",
    department: "Allied Health",
    location: "Banashankari, Bangalore",
    type: "Full-time",
    experience: "1–4 years",
    qualification: "D.Pharm / B.Pharm",
    description:
      "Dispense medicines safely, verify prescriptions, maintain inventory, and guide patients on proper medication usage.",
  },
  {
    id: 6,
    title: "Hospital Operations Executive",
    department: "Operations",
    location: "Banashankari, Bangalore",
    type: "Full-time",
    experience: "2–4 years",
    qualification: "Graduate / MHA preferred",
    description:
      "Coordinate day-to-day hospital operations, support department workflows, and improve service delivery across patient touchpoints.",
  },
];

const benefits = [
  {
    icon: HeartPulse,
    title: "Purposeful Work",
    text: "Make a meaningful difference in the lives of patients and their families every day.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    text: "Access clinical learning, departmental training and professional development opportunities.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    text: "Work with experienced doctors, nurses, technicians and healthcare professionals.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Workplace",
    text: "Be part of a quality-focused hospital with strong patient-safety and clinical protocols.",
  },
];

const hiringSteps = [
  {
    number: "01",
    title: "Submit Application",
    text: "Apply for a suitable opening and share your updated resume.",
  },
  {
    number: "02",
    title: "Profile Review",
    text: "Our HR team reviews your qualifications, skills and experience.",
  },
  {
    number: "03",
    title: "Interview",
    text: "Shortlisted candidates attend a departmental or HR interview.",
  },
  {
    number: "04",
    title: "Selection & Onboarding",
    text: "Selected candidates receive an offer and onboarding guidance.",
  },
];

export default function Careers() {
  const [selectedDepartment, setSelectedDepartment] =
    useState("All Departments");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesDepartment =
        selectedDepartment === "All Departments" ||
        job.department === selectedDepartment;

      const searchValue = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        job.title.toLowerCase().includes(searchValue) ||
        job.department.toLowerCase().includes(searchValue) ||
        job.qualification.toLowerCase().includes(searchValue);

      return matchesDepartment && matchesSearch;
    });
  }, [selectedDepartment, searchTerm]);

  return (
    <>
      <main className="careers-page">
        <section className="careers-hero">
          <div className="careers-hero-pattern" />

          <div className="careers-container careers-hero-grid">
            <div className="careers-hero-content">
              <div className="careers-eyebrow">
                <BriefcaseBusiness size={15} />
                Careers at Excelcare Hospital
              </div>

              <h1>
                Build Your Career.
                <br />
                <em>Make a Difference.</em>
              </h1>

              <p>
                Join a multidisciplinary healthcare team committed to clinical
                excellence, compassionate service and better patient outcomes.
              </p>

              <div className="careers-hero-actions">
                <a href="#open-positions" className="careers-primary-btn">
                  View Open Positions
                  <ChevronRight size={18} />
                </a>

                <a
                  href="mailto:jobs@excelcare.in"
                  className="careers-secondary-btn"
                >
                  <Mail size={17} />
                  Send Your Resume
                </a>
              </div>
            </div>

            <div className="careers-hero-card">
              <div className="hero-card-top">
                <span>Join Our Team</span>
                <Stethoscope size={25} />
              </div>

              <h2>Care that begins with people.</h2>

              <p>
                We welcome skilled, compassionate and service-oriented
                professionals who believe in delivering patient-first healthcare.
              </p>

              <div className="hero-card-points">
                <div>
                  <CheckCircle2 size={18} />
                  Clinical and non-clinical roles
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Learning-focused environment
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Multidisciplinary teamwork
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="careers-intro-section">
          <div className="careers-container careers-intro-grid">
            <div className="careers-section-heading">
              <span className="careers-section-label">Work With Us</span>

              <h2>
                Grow with a hospital that puts
                <em> patients and people first.</em>
              </h2>
            </div>

            <div className="careers-intro-copy">
              <p>
                At Excelcare Hospital, every team member contributes to the
                patient journey. From doctors and nurses to technicians,
                administrators and support teams, we work together to make
                healthcare safer, smoother and more compassionate.
              </p>

              <p>
                We provide an environment where professionals can strengthen
                their skills, learn from experienced teams and build meaningful
                healthcare careers.
              </p>
            </div>
          </div>
        </section>

        <section className="careers-benefits-section">
          <div className="careers-container">
            <div className="careers-centered-heading">
              <span className="careers-section-label">Why Excelcare</span>
              <h2>A workplace designed for healthcare professionals</h2>
              <p>
                Build your career in an environment centred on collaboration,
                quality, learning and respectful patient care.
              </p>
            </div>

            <div className="careers-benefits-grid">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <article className="careers-benefit-card" key={benefit.title}>
                    <div className="careers-benefit-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <h3>{benefit.title}</h3>
                    <p>{benefit.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="careers-jobs-section" id="open-positions">
          <div className="careers-container">
            <div className="careers-jobs-heading">
              <div>
                <span className="careers-section-label">Current Vacancies</span>
                <h2>Explore open positions</h2>
                <p>
                  Find a role that matches your skills, qualifications and career
                  goals.
                </p>
              </div>

              <div className="careers-opening-count">
                <strong>{filteredJobs.length}</strong>
                <span>
                  {filteredJobs.length === 1
                    ? "Position Available"
                    : "Positions Available"}
                </span>
              </div>
            </div>

            <div className="careers-filter-panel">
              <div className="careers-search-box">
                <Search size={19} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search by role, department or qualification"
                  aria-label="Search job openings"
                />
              </div>

              <div className="careers-department-filters">
                {departments.map((department) => (
                  <button
                    type="button"
                    key={department}
                    className={
                      selectedDepartment === department ? "active" : ""
                    }
                    onClick={() => setSelectedDepartment(department)}
                  >
                    {department}
                  </button>
                ))}
              </div>
            </div>

            <div className="careers-jobs-list">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <article className="careers-job-card" key={job.id}>
                    <div className="careers-job-main">
                      <div className="careers-job-department">
                        {job.department}
                      </div>

                      <h3>{job.title}</h3>
                      <p>{job.description}</p>

                      <div className="careers-job-meta">
                        <span>
                          <MapPin size={15} />
                          {job.location}
                        </span>

                        <span>
                          <Clock3 size={15} />
                          {job.type}
                        </span>

                        <span>
                          <BriefcaseBusiness size={15} />
                          {job.experience}
                        </span>
                      </div>
                    </div>

                    <div className="careers-job-side">
                      <div className="careers-qualification">
                        <span>Qualification</span>
                        <strong>{job.qualification}</strong>
                      </div>

                      <Link
                        to={`/careers/apply?role=${encodeURIComponent(
                          job.title
                        )}&department=${encodeURIComponent(job.department)}`}
                        className="careers-apply-btn"
                      >
                        Apply Now
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </article>
                ))
              ) : (
                <div className="careers-no-results">
                  <Search size={31} />
                  <h3>No matching positions found</h3>
                  <p>Try another search term or select a different department.</p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedDepartment("All Departments");
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            <div className="careers-resume-note">
              <div className="careers-resume-icon">
                <Mail size={24} />
              </div>

              <div>
                <h3>Cannot find a suitable opening?</h3>
                <p>
                  Share your profile with our HR team. We will contact you when a
                  suitable opportunity becomes available.
                </p>
              </div>

              <a href="mailto:jobs@excelcare.in">
                Email Your Resume
                <ChevronRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="careers-process-section">
          <div className="careers-container">
            <div className="careers-centered-heading process-heading">
              <span className="careers-section-label">Hiring Process</span>
              <h2>What happens after you apply?</h2>
              <p>
                Our recruitment process is designed to be simple, transparent and
                role-focused.
              </p>
            </div>

            <div className="careers-process-grid">
              {hiringSteps.map((step) => (
                <article className="careers-process-card" key={step.number}>
                  <div className="careers-process-number">{step.number}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="careers-equal-section">
          <div className="careers-container careers-equal-grid">
            <div className="careers-equal-icon">
              <Users size={38} strokeWidth={1.6} />
            </div>

            <div>
              <span className="careers-section-label">Equal Opportunity</span>
              <h2>We value skill, integrity and compassion.</h2>
              <p>
                Excelcare Hospital is committed to providing fair employment
                opportunities. Candidates are considered based on role
                suitability, qualifications, experience and professional
                competence.
              </p>
            </div>
          </div>
        </section>

        <section className="careers-final-cta">
          <div className="careers-container careers-cta-inner">
            <div>
              <span>Start Your Journey With Us</span>
              <h2>Ready to build a meaningful healthcare career?</h2>
              <p>
                Apply for an open position or share your resume with our human
                resources team.
              </p>
            </div>

            <div className="careers-cta-actions">
              <a href="#open-positions" className="careers-primary-btn">
                Explore Vacancies
                <ChevronRight size={18} />
              </a>

              <a
                href="mailto:jobs@excelcare.in"
                className="careers-white-btn"
              >
                <Mail size={17} />
                jobs@excelcare.in
              </a>
            </div>
          </div>
        </section>

        <style>{`
          @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap");

          .careers-page {
            --career-teal: #0D8182;
            --career-teal-dark: #0D8182;
            --career-teal-deep: #0D8182;
            --career-teal-mid: #0D8182;
            --career-teal-glow: #0D8182;
            --career-teal-light: #eefafa;
            --career-teal-soft: rgba(13,129,130,0.14);
            --career-teal-faint: rgba(13,129,130,0.08);
            --career-gold: #0D8182;
            --career-gold-dark: #0D8182;
            --career-gold-pale: #ffffff;
            --career-white: #ffffff;
            --career-off-white: #eefafa;
            --career-text: #0D8182;
            --career-body-dark: #0b4f50;
            --career-muted: #4b7378;
            --career-border: rgba(13,129,130,0.16);
            background: #ffffff;
            color: var(--career-text);
            font-family: "DM Sans", sans-serif;
          }

          .careers-page *,
          .careers-page *::before,
          .careers-page *::after {
            box-sizing: border-box;
          }

          .careers-container {
            width: min(100% - 48px, 1280px);
            margin: 0 auto;
          }

          .careers-hero {
            position: relative;
            overflow: hidden;
            color: #ffffff;
            background:
              radial-gradient(
                circle at 84% 24%,
                rgba(215, 181, 109, 0.2),
                transparent 27%
              ),
              linear-gradient(
                125deg,
                #0D8182 0%,
                #0D8182 100%
              );
          }

          .careers-hero-pattern {
            position: absolute;
            inset: 0;
            opacity: 0.13;
            pointer-events: none;
            background-image:
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px);
            background-size: 68px 68px;
          }

          .careers-hero-grid {
            position: relative;
            z-index: 2;
            min-height: 610px;
            padding: 92px 0;
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(360px, 0.75fr);
            align-items: center;
            gap: 80px;
          }

          .careers-hero-content {
            max-width: 740px;
          }

          .careers-eyebrow,
          .careers-section-label {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            color: var(--career-gold);
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.7px;
            text-transform: uppercase;
          }

          .careers-hero-content h1 {
            margin: 18px 0 22px;
            color: #ffffff;
            font-family: "DM Serif Display", serif;
            font-size: clamp(46px, 6.2vw, 78px);
            line-height: 0.99;
            font-weight: 400;
            letter-spacing: -0.035em;
          }

          .careers-hero-content h1 em {
            color: var(--career-gold);
            font-weight: 400;
          }

          .careers-hero-content > p {
            max-width: 650px;
            margin: 0;
            color: rgba(255,255,255,0.86);
            font-size: clamp(16px, 1.45vw, 19px);
            line-height: 1.75;
          }

          .careers-hero-actions,
          .careers-cta-actions {
            display: flex;
            align-items: center;
            gap: 14px;
            flex-wrap: wrap;
          }

          .careers-hero-actions {
            margin-top: 32px;
          }

          .careers-primary-btn,
          .careers-secondary-btn,
          .careers-white-btn {
            min-height: 56px;
            padding: 0 25px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 800;
            transition:
              transform 0.22s ease,
              box-shadow 0.22s ease,
              background 0.22s ease;
          }

          .careers-primary-btn {
            background: var(--career-gold);
            color: #ffffff;
            box-shadow: 0 14px 34px rgba(13,129,130,0.22);
          }

          .careers-primary-btn:hover {
            background: var(--career-gold-dark);
            transform: translateY(-2px);
          }

          .careers-secondary-btn,
          .careers-white-btn {
            border: 1px solid rgba(255,255,255,0.28);
            background: rgba(255,255,255,0.1);
            color: #ffffff;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }

          .careers-secondary-btn:hover,
          .careers-white-btn:hover {
            background: rgba(255,255,255,0.17);
            transform: translateY(-2px);
          }

          .careers-hero-card {
            position: relative;
            padding: 34px;
            border: 1px solid rgba(255,255,255,0.19);
            border-radius: 28px;
            background:
              linear-gradient(
                145deg,
                rgba(255,255,255,0.16),
                rgba(255,255,255,0.06)
              );
            box-shadow: 0 28px 70px rgba(0,0,0,0.2);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
          }

          .careers-hero-card::before {
            content: "";
            position: absolute;
            top: 0;
            left: 34px;
            width: 74px;
            height: 4px;
            border-radius: 0 0 8px 8px;
            background: var(--career-gold);
          }

          .hero-card-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: var(--career-gold);
          }

          .hero-card-top span {
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
            text-transform: uppercase;
          }

          .careers-hero-card h2 {
            margin: 25px 0 13px;
            color: #ffffff;
            font-family: "DM Serif Display", serif;
            font-size: 35px;
            line-height: 1.12;
            font-weight: 400;
          }

          .careers-hero-card > p {
            margin: 0;
            color: rgba(255,255,255,0.76);
            font-size: 14px;
            line-height: 1.75;
          }

          .hero-card-points {
            margin-top: 25px;
            display: grid;
            gap: 14px;
          }

          .hero-card-points div {
            display: flex;
            align-items: center;
            gap: 10px;
            color: rgba(255,255,255,0.94);
            font-size: 13px;
            font-weight: 700;
          }

          .hero-card-points svg {
            color: var(--career-gold);
            flex: 0 0 auto;
          }

          .careers-intro-section,
          .careers-benefits-section,
          .careers-jobs-section,
          .careers-process-section {
            padding: 94px 0;
          }

          .careers-intro-section,
          .careers-jobs-section {
            background: #ffffff;
          }

          .careers-intro-grid {
            display: grid;
            grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
            gap: 100px;
            align-items: start;
          }

          .careers-section-heading h2,
          .careers-centered-heading h2,
          .careers-jobs-heading h2,
          .careers-equal-grid h2,
          .careers-final-cta h2 {
            margin: 13px 0 0;
            color: var(--career-teal-deep);
            font-family: "DM Serif Display", serif;
            font-weight: 400;
            letter-spacing: -0.025em;
          }

          .careers-section-heading h2 {
            max-width: 580px;
            font-size: clamp(37px, 4vw, 55px);
            line-height: 1.09;
          }

          .careers-section-heading h2 em {
            color: var(--career-teal);
            font-weight: 400;
          }

          .careers-intro-copy {
            padding-top: 30px;
            border-top: 1px solid var(--career-border);
          }

          .careers-intro-copy p,
          .careers-centered-heading > p,
          .careers-jobs-heading p,
          .careers-equal-grid p {
            color: var(--career-muted);
          }

          .careers-intro-copy p {
            margin: 0 0 18px;
            font-size: 16px;
            line-height: 1.85;
          }

          .careers-benefits-section,
          .careers-equal-section {
            background:
              radial-gradient(
                circle at 12% 10%,
                rgba(13,129,130,0.1),
                transparent 30%
              ),
              linear-gradient(
                135deg,
                #ffffff 0%,
                var(--career-teal-light) 56%,
                rgba(13,129,130,0.1) 100%
              );
          }

          .careers-centered-heading {
            max-width: 720px;
            margin: 0 auto 46px;
            text-align: center;
          }

          .careers-centered-heading h2 {
            font-size: clamp(35px, 3.5vw, 49px);
            line-height: 1.13;
          }

          .careers-centered-heading > p {
            max-width: 650px;
            margin: 17px auto 0;
            font-size: 15px;
            line-height: 1.75;
          }

          .careers-benefits-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 20px;
          }

          .careers-benefit-card {
            min-height: 285px;
            padding: 30px;
            border: 1px solid var(--career-border);
            border-radius: 22px;
            background:
              linear-gradient(
                180deg,
                #ffffff 0%,
                rgba(232,245,243,0.48) 100%
              );
            transition:
              transform 0.24s ease,
              box-shadow 0.24s ease,
              border-color 0.24s ease;
          }

          .careers-benefit-card:hover,
          .careers-job-card:hover {
            transform: translateY(-4px);
            border-color: rgba(13,129,130,0.22);
            box-shadow: 0 20px 48px rgba(13,129,130,0.11);
          }

          .careers-benefit-icon,
          .careers-equal-icon {
            display: grid;
            place-items: center;
            background: var(--career-teal-light);
            color: var(--career-teal);
          }

          .careers-benefit-icon {
            width: 54px;
            height: 54px;
            margin-bottom: 24px;
            border-radius: 16px;
          }

          .careers-benefit-card h3 {
            margin: 0 0 12px;
            color: var(--career-teal-deep);
            font-family: "DM Serif Display", serif;
            font-size: 24px;
            font-weight: 400;
          }

          .careers-benefit-card p {
            margin: 0;
            color: var(--career-muted);
            font-size: 14px;
            line-height: 1.75;
          }

          .careers-jobs-section {
            scroll-margin-top: 110px;
          }

          .careers-jobs-heading {
            margin-bottom: 35px;
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 35px;
          }

          .careers-jobs-heading h2 {
            font-size: clamp(38px, 4vw, 54px);
            line-height: 1.1;
          }

          .careers-jobs-heading p {
            margin: 13px 0 0;
            font-size: 15px;
            line-height: 1.7;
          }

          .careers-opening-count {
            flex: 0 0 auto;
            min-width: 160px;
            padding-left: 25px;
            border-left: 1px solid var(--career-border);
            display: flex;
            flex-direction: column;
          }

          .careers-opening-count strong {
            color: var(--career-teal);
            font-family: "DM Serif Display", serif;
            font-size: 42px;
            font-weight: 400;
            line-height: 1;
          }

          .careers-opening-count span {
            margin-top: 7px;
            color: var(--career-muted);
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1px;
            text-transform: uppercase;
          }

          .careers-filter-panel {
            margin-bottom: 27px;
            padding: 18px;
            border: 1px solid var(--career-border);
            border-radius: 20px;
            background: #eefafa;
          }

          .careers-search-box {
            height: 56px;
            padding: 0 18px;
            border: 1px solid rgba(13,129,130,0.16);
            border-radius: 14px;
            display: flex;
            align-items: center;
            gap: 12px;
            background: #ffffff;
            color: var(--career-teal);
          }

          .careers-search-box:focus-within {
            border-color: var(--career-teal);
            box-shadow: 0 0 0 4px rgba(13,129,130,0.08);
          }

          .careers-search-box input {
            width: 100%;
            height: 100%;
            border: none;
            outline: none;
            background: transparent;
            color: var(--career-text);
            font-family: "DM Sans", sans-serif;
            font-size: 14px;
          }

          .careers-department-filters {
            margin-top: 15px;
            display: flex;
            gap: 9px;
            overflow-x: auto;
            scrollbar-width: none;
          }

          .careers-department-filters::-webkit-scrollbar {
            display: none;
          }

          .careers-department-filters button {
            flex: 0 0 auto;
            min-height: 40px;
            padding: 0 17px;
            border: 1px solid var(--career-border);
            border-radius: 999px;
            background: #ffffff;
            color: var(--career-muted);
            font-family: "DM Sans", sans-serif;
            font-size: 12px;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
          }

          .careers-department-filters button:hover,
          .careers-department-filters button.active {
            border-color: var(--career-teal);
            background: var(--career-teal);
            color: #ffffff;
          }

          .careers-jobs-list {
            display: grid;
            gap: 15px;
          }

          .careers-job-card {
            padding: 28px;
            border: 1px solid var(--career-border);
            border-radius: 20px;
            display: grid;
            grid-template-columns: minmax(0, 1fr) 260px;
            gap: 35px;
            background:
              linear-gradient(
                180deg,
                #ffffff 0%,
                rgba(232,245,243,0.3) 100%
              );
            transition:
              transform 0.24s ease,
              box-shadow 0.24s ease,
              border-color 0.24s ease;
          }

          .careers-job-department {
            margin-bottom: 10px;
            color: var(--career-teal);
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1.5px;
            text-transform: uppercase;
          }

          .careers-job-main h3 {
            margin: 0;
            color: var(--career-teal-deep);
            font-family: "DM Serif Display", serif;
            font-size: 28px;
            font-weight: 400;
            line-height: 1.2;
          }

          .careers-job-main > p {
            max-width: 730px;
            margin: 12px 0 18px;
            color: var(--career-muted);
            font-size: 14px;
            line-height: 1.72;
          }

          .careers-job-meta {
            display: flex;
            align-items: center;
            gap: 18px;
            flex-wrap: wrap;
          }

          .careers-job-meta span {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            color: var(--career-muted);
            font-size: 12px;
            font-weight: 700;
          }

          .careers-job-meta svg {
            color: var(--career-teal);
          }

          .careers-job-side {
            padding-left: 28px;
            border-left: 1px solid var(--career-border);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 22px;
          }

          .careers-qualification span {
            display: block;
            margin-bottom: 7px;
            color: #4b7378;
            font-size: 9px;
            font-weight: 900;
            letter-spacing: 1.3px;
            text-transform: uppercase;
          }

          .careers-qualification strong {
            color: var(--career-teal-deep);
            font-size: 13px;
            line-height: 1.55;
          }

          .careers-apply-btn {
            min-height: 48px;
            padding: 0 19px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            background: var(--career-teal);
            color: #ffffff;
            text-decoration: none;
            font-size: 13px;
            font-weight: 800;
            transition:
              transform 0.22s ease,
              background 0.22s ease;
          }

          .careers-apply-btn:hover {
            background: var(--career-teal-dark);
            transform: translateY(-2px);
          }

          .careers-no-results {
            padding: 65px 24px;
            border: 1px dashed rgba(13,129,130,0.16);
            border-radius: 20px;
            text-align: center;
            background: #eefafa;
            color: var(--career-muted);
          }

          .careers-no-results svg {
            color: var(--career-teal);
          }

          .careers-no-results h3 {
            margin: 15px 0 8px;
            color: var(--career-teal-deep);
            font-family: "DM Serif Display", serif;
            font-size: 26px;
            font-weight: 400;
          }

          .careers-no-results p {
            margin: 0;
            font-size: 14px;
          }

          .careers-no-results button {
            margin-top: 19px;
            min-height: 43px;
            padding: 0 18px;
            border: none;
            border-radius: 999px;
            background: var(--career-teal);
            color: #ffffff;
            font-family: "DM Sans", sans-serif;
            font-weight: 800;
            cursor: pointer;
          }

          .careers-resume-note {
            margin-top: 28px;
            padding: 25px;
            border-radius: 20px;
            display: grid;
            grid-template-columns: auto minmax(0, 1fr) auto;
            align-items: center;
            gap: 20px;
            background: var(--career-gold-pale);
            border: 1px solid rgba(13,129,130,0.16);
          }

          .careers-resume-icon {
            width: 52px;
            height: 52px;
            border-radius: 16px;
            display: grid;
            place-items: center;
            background: #ffffff;
            color: var(--career-gold);
          }

          .careers-resume-note h3 {
            margin: 0 0 5px;
            color: var(--career-teal-deep);
            font-family: "DM Serif Display", serif;
            font-size: 22px;
            font-weight: 400;
          }

          .careers-resume-note p {
            margin: 0;
            color: var(--career-muted);
            font-size: 13px;
            line-height: 1.65;
          }

          .careers-resume-note > a {
            min-height: 46px;
            padding: 0 18px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: var(--career-gold);
            color: #ffffff;
            text-decoration: none;
            font-size: 12px;
            font-weight: 800;
            white-space: nowrap;
          }

          .careers-process-section {
            background:
              radial-gradient(
                circle at 88% 12%,
                rgba(13,129,130,0.10),
                transparent 28%
              ),
              linear-gradient(
                135deg,
                #0D8182 0%,
                #0D8182 100%
              );
          }

          .process-heading h2 {
            color: #ffffff;
          }

          .process-heading > p {
            color: rgba(255,255,255,0.72);
          }

          .careers-process-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 18px;
          }

          .careers-process-card {
            min-height: 245px;
            padding: 27px;
            border: 1px solid rgba(255,255,255,0.14);
            border-radius: 20px;
            background: rgba(255,255,255,0.07);
          }

          .careers-process-number {
            color: var(--career-gold);
            font-family: "DM Serif Display", serif;
            font-size: 34px;
            line-height: 1;
          }

          .careers-process-card h3 {
            margin: 27px 0 11px;
            color: #ffffff;
            font-family: "DM Serif Display", serif;
            font-size: 23px;
            font-weight: 400;
          }

          .careers-process-card p {
            margin: 0;
            color: rgba(255,255,255,0.68);
            font-size: 13px;
            line-height: 1.75;
          }

          .careers-equal-section {
            padding: 80px 0;
          }

          .careers-equal-grid {
            max-width: 920px;
            display: grid;
            grid-template-columns: auto minmax(0, 1fr);
            align-items: start;
            gap: 28px;
          }

          .careers-equal-icon {
            width: 72px;
            height: 72px;
            border-radius: 22px;
            box-shadow: 0 15px 35px rgba(13,129,130,0.09);
          }

          .careers-equal-grid h2 {
            font-size: clamp(31px, 3.3vw, 43px);
            line-height: 1.12;
          }

          .careers-equal-grid p {
            margin: 15px 0 0;
            font-size: 15px;
            line-height: 1.8;
          }

          .careers-final-cta {
            padding: 82px 0;
            background:
              radial-gradient(
                circle at 90% 20%,
                rgba(13,129,130,0.12),
                transparent 25%
              ),
              linear-gradient(
                135deg,
                #0D8182 0%,
                #0D8182 100%
              );
          }

          .careers-cta-inner {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            align-items: center;
            gap: 50px;
          }

          .careers-final-cta > .careers-container > div:first-child > span {
            color: var(--career-gold);
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1.6px;
            text-transform: uppercase;
          }

          .careers-final-cta h2 {
            max-width: 680px;
            color: #ffffff;
            font-size: clamp(35px, 4vw, 52px);
            line-height: 1.08;
          }

          .careers-final-cta p {
            margin: 15px 0 0;
            color: rgba(255,255,255,0.74);
            font-size: 14px;
            line-height: 1.7;
          }

          .careers-cta-actions {
            justify-content: flex-end;
          }

          @media (max-width: 1080px) {
            .careers-hero-grid {
              grid-template-columns: minmax(0, 1fr) minmax(320px, 0.72fr);
              gap: 45px;
            }

            .careers-benefits-grid,
            .careers-process-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .careers-job-card {
              grid-template-columns: minmax(0, 1fr) 230px;
            }

            .careers-cta-inner {
              grid-template-columns: 1fr;
            }

            .careers-cta-actions {
              justify-content: flex-start;
            }
          }

          @media (max-width: 820px) {
            .careers-container {
              width: min(100% - 36px, 1280px);
            }

            .careers-hero-grid {
              min-height: auto;
              padding: 78px 0;
              grid-template-columns: 1fr;
              gap: 48px;
            }

            .careers-hero-card {
              max-width: 620px;
            }

            .careers-intro-grid {
              grid-template-columns: 1fr;
              gap: 35px;
            }

            .careers-intro-copy {
              padding-top: 24px;
            }

            .careers-job-card {
              grid-template-columns: 1fr;
              gap: 22px;
            }

            .careers-job-side {
              padding: 20px 0 0;
              border-left: none;
              border-top: 1px solid var(--career-border);
              flex-direction: row;
              align-items: flex-end;
            }

            .careers-apply-btn {
              min-width: 150px;
            }

            .careers-resume-note {
              grid-template-columns: auto minmax(0, 1fr);
            }

            .careers-resume-note > a {
              grid-column: 2;
              justify-self: start;
            }
          }

          @media (max-width: 640px) {
            .careers-container {
              width: min(100% - 30px, 1280px);
            }

            .careers-hero-grid {
              padding: 62px 0;
            }

            .careers-hero-content h1 {
              font-size: clamp(39px, 12.2vw, 56px);
            }

            .careers-hero-actions,
            .careers-cta-actions {
              flex-direction: column;
              align-items: stretch;
            }

            .careers-primary-btn,
            .careers-secondary-btn,
            .careers-white-btn {
              width: 100%;
            }

            .careers-hero-card {
              padding: 27px 22px;
              border-radius: 22px;
            }

            .careers-hero-card h2 {
              font-size: 30px;
            }

            .careers-intro-section,
            .careers-benefits-section,
            .careers-jobs-section,
            .careers-process-section {
              padding: 72px 0;
            }

            .careers-benefits-grid,
            .careers-process-grid {
              grid-template-columns: 1fr;
            }

            .careers-benefit-card {
              min-height: auto;
            }

            .careers-jobs-heading {
              align-items: flex-start;
              flex-direction: column;
            }

            .careers-opening-count {
              padding: 0;
              border-left: none;
            }

            .careers-filter-panel {
              padding: 13px;
            }

            .careers-search-box {
              height: 52px;
            }

            .careers-job-card {
              padding: 22px 18px;
            }

            .careers-job-main h3 {
              font-size: 25px;
            }

            .careers-job-meta {
              align-items: flex-start;
              flex-direction: column;
              gap: 10px;
            }

            .careers-job-side {
              align-items: stretch;
              flex-direction: column;
            }

            .careers-apply-btn {
              width: 100%;
            }

            .careers-resume-note {
              padding: 22px 18px;
              grid-template-columns: 1fr;
            }

            .careers-resume-note > a {
              width: 100%;
              grid-column: auto;
              justify-content: center;
            }

            .careers-equal-section {
              padding: 66px 0;
            }

            .careers-equal-grid {
              grid-template-columns: 1fr;
            }

            .careers-final-cta {
              padding: 68px 0;
            }
          }

          @media (max-width: 400px) {
            .careers-container {
              width: min(100% - 24px, 1280px);
            }

            .careers-hero-content h1 {
              font-size: 38px;
            }

            .careers-section-heading h2,
            .careers-centered-heading h2,
            .careers-jobs-heading h2 {
              font-size: 33px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .careers-page *,
            .careers-page *::before,
            .careers-page *::after {
              scroll-behavior: auto !important;
              transition: none !important;
              animation: none !important;
            }
          }
        
          /* =========================================================
             FINAL EXCELCARE TEAL-ONLY COLOR OVERRIDE
             Uses only:
             #0D8182, #ffffff, #eefafa, #0b4f50, #4b7378
             and teal alpha values.
             ========================================================= */

          .careers-page {
            background: #ffffff !important;
            color: #0D8182 !important;
          }

          .careers-hero,
          .careers-process-section,
          .careers-final-cta {
            background:
              radial-gradient(
                circle at 84% 20%,
                rgba(255,255,255,0.14),
                transparent 28%
              ),
              linear-gradient(
                135deg,
                #0D8182 0%,
                #0D8182 100%
              ) !important;
          }

          .careers-hero-content h1 em,
          .careers-eyebrow,
          .hero-card-top,
          .hero-card-points svg,
          .careers-process-number,
          .careers-final-cta > .careers-container > div:first-child > span {
            color: #ffffff !important;
          }

          .careers-primary-btn,
          .careers-resume-note > a {
            background: #ffffff !important;
            color: #0D8182 !important;
            box-shadow: 0 14px 34px rgba(13,129,130,0.22) !important;
          }

          .careers-primary-btn:hover,
          .careers-resume-note > a:hover {
            background: #eefafa !important;
            color: #0D8182 !important;
          }

          .careers-hero-card::before {
            background: #ffffff !important;
          }

          .careers-intro-section,
          .careers-jobs-section {
            background: #ffffff !important;
          }

          .careers-benefits-section,
          .careers-equal-section {
            background:
              radial-gradient(
                circle at 12% 10%,
                rgba(13,129,130,0.08),
                transparent 30%
              ),
              linear-gradient(
                135deg,
                #ffffff 0%,
                #eefafa 100%
              ) !important;
          }

          .careers-section-heading h2,
          .careers-centered-heading h2,
          .careers-jobs-heading h2,
          .careers-equal-grid h2,
          .careers-benefit-card h3,
          .careers-job-main h3,
          .careers-qualification strong,
          .careers-no-results h3,
          .careers-resume-note h3 {
            color: #0D8182 !important;
          }

          .careers-section-heading h2 em,
          .careers-section-label,
          .careers-opening-count strong,
          .careers-job-department,
          .careers-job-meta svg,
          .careers-search-box,
          .careers-benefit-icon,
          .careers-equal-icon,
          .careers-resume-icon,
          .careers-no-results svg {
            color: #0D8182 !important;
          }

          .careers-intro-copy p,
          .careers-centered-heading > p,
          .careers-jobs-heading p,
          .careers-equal-grid p,
          .careers-benefit-card p,
          .careers-job-main > p,
          .careers-job-meta span,
          .careers-opening-count span,
          .careers-resume-note p,
          .careers-no-results,
          .careers-department-filters button,
          .careers-search-box input {
            color: #4b7378 !important;
          }

          .careers-benefit-card,
          .careers-job-card,
          .careers-filter-panel,
          .careers-search-box,
          .careers-no-results,
          .careers-equal-icon {
            background: #ffffff !important;
            border-color: rgba(13,129,130,0.16) !important;
          }

          .careers-benefit-icon,
          .careers-resume-note,
          .careers-consent,
          .careers-equal-icon {
            background: #eefafa !important;
          }

          .careers-department-filters button:hover,
          .careers-department-filters button.active,
          .careers-apply-btn,
          .careers-no-results button {
            background: #0D8182 !important;
            color: #ffffff !important;
            border-color: #0D8182 !important;
          }

          .careers-apply-btn:hover {
            background: #0D8182 !important;
          }

          .careers-resume-note {
            border-color: rgba(13,129,130,0.16) !important;
          }

          .careers-process-card {
            background: rgba(255,255,255,0.10) !important;
            border-color: rgba(255,255,255,0.20) !important;
          }

          .process-heading h2,
          .process-heading > p,
          .careers-process-card h3,
          .careers-process-card p,
          .careers-final-cta h2,
          .careers-final-cta p {
            color: #ffffff !important;
          }

          .careers-white-btn,
          .careers-secondary-btn {
            border-color: rgba(255,255,255,0.28) !important;
            background: rgba(255,255,255,0.10) !important;
            color: #ffffff !important;
          }

          .careers-white-btn:hover,
          .careers-secondary-btn:hover {
            background: rgba(255,255,255,0.16) !important;
          }
`}</style>
      </main>

      <ContactFooter />
    </>
  );
}
