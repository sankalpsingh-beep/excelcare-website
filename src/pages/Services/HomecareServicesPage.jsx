import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";

import homecareHero from "../../assets/images/Services/homecare-hero.jpg";
import homecareImg from "../../assets/images/Services/homecare.jpg";
import homeImg from "../../assets/images/Services/home.jpg";

const C = {
  teal: "#0D8182",
  tealDark: "#0B6667",
  tealDeep: "#075354",
  tealSoft: "#E8F5F3",
  gold: "#d7b56d",
  goldDark: "#B99648",
  white: "#FFFFFF",
  paper: "#F7FBFA",
  cream: "#FFF8EE",
  text: "#0B4F50",
  muted: "#4B7378",
  border: "rgba(13,129,130,0.16)",
  shadow: "0 24px 70px rgba(13,129,130,0.14)",
  serif: '"DM Serif Display", "Playfair Display", Georgia, serif',
  sans: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const highlights = [
  "Lab sample collection at home",
  "Home nursing support",
  "Medicine delivery with prescription",
  "Doctor, nurse and therapy visits",
  "Level 3 home sleep studies",
  "Palliative care support",
];

const serviceTopics = [
  {
    id: "nursing",
    label: "Home Nursing",
    title: "Selected nursing support at home",
    desc: "Experienced staff can assist with selected procedures based on clinical suitability and availability.",
    points: ["Injections", "ECG", "Catheterisation", "NG tube insertion", "Experienced nursing staff"],
  },
  {
    id: "diagnostics",
    label: "Diagnostics at Home",
    title: "Lab sample collection and reporting support",
    desc: "Home sample collection can reduce travel for elderly, recovering and follow-up patients.",
    points: ["Blood sample collection", "Routine lab support", "Coordinated reporting", "Post-discharge convenience"],
  },
  {
    id: "visits",
    label: "At-home Care Support",
    title: "Medicine delivery, visits and therapy support",
    desc: "Selected home visits may be coordinated depending on patient need, clinical suitability and availability.",
    points: ["Medicine delivery", "Doctor or nurse visit", "Physiotherapy", "Respiratory therapy", "Palliative care"],
  },
  {
    id: "sleep",
    label: "Sleep Study Support",
    title: "Level 3 home sleep studies",
    desc: "Technician-assisted testing may be arranged for patients with snoring or suspected sleep apnea.",
    points: ["Snoring assessment", "Sleep apnea screening", "Technician visit", "Home-based testing"],
  },
];

const steps = [
  ["01", "Share the requirement", "Tell the team whether you need sample collection, nursing, medicine delivery or a home visit."],
  ["02", "Suitability check", "The team confirms whether the requested service can be safely arranged at home."],
  ["03", "Service coordination", "The visit or support is scheduled based on location and availability."],
];

function useHomecareSEO() {
  useEffect(() => {
    const previousTitle = document.title;

    const canonicalUrl = "https://www.excelcare.in/services/homecare-services";
    const pageTitle =
      "Homecare Services in South Bangalore | Excelcare Hospital";
    const description =
      "Excelcare Hospital in Banashankari, South Bangalore offers selected homecare services including lab sample collection, home nursing support, medicine delivery, physiotherapy, respiratory therapy, Level 3 home sleep studies and palliative care support.";

    document.title = pageTitle;

    const setMeta = (attr, key, content) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
      return tag;
    };

    const tags = [
      setMeta("name", "description", description),
      setMeta(
        "name",
        "keywords",
        "homecare services Bangalore, home nursing Banashankari, home healthcare South Bangalore, lab sample collection at home Bangalore, physiotherapy at home Bangalore, sleep study at home Bangalore, Excelcare Hospital homecare"
      ),
      setMeta(
        "name",
        "robots",
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      ),
      setMeta("property", "og:title", pageTitle),
      setMeta("property", "og:description", description),
      setMeta("property", "og:type", "website"),
      setMeta("property", "og:url", canonicalUrl),
      setMeta("property", "og:image", homecareHero),
      setMeta("name", "twitter:card", "summary_large_image"),
      setMeta("name", "twitter:title", pageTitle),
      setMeta("name", "twitter:description", description),
      setMeta("name", "twitter:image", homecareHero),
      setMeta("name", "geo.region", "IN-KA"),
      setMeta("name", "geo.placename", "Banashankari, Bengaluru"),
    ];

    let canonical = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Hospital",
          "@id": "https://www.excelcare.in/#hospital",
          name: "Excelcare Hospital",
          url: "https://www.excelcare.in/",
          telephone: "+91-80-49058810",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          areaServed: [
            {
              "@type": "Place",
              name: "Banashankari, Bengaluru",
            },
            {
              "@type": "Place",
              name: "South Bangalore",
            },
          ],
        },
        {
          "@type": "Service",
          "@id": `${canonicalUrl}#service`,
          name: "Homecare Services",
          serviceType: "Hospital-guided homecare services",
          url: canonicalUrl,
          description,
          provider: {
            "@id": "https://www.excelcare.in/#hospital",
          },
          areaServed: [
            "Banashankari",
            "South Bangalore",
            "Bengaluru",
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Excelcare Homecare Services",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Lab sample collection at home",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Home nursing support",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Medicine delivery with prescription",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Physiotherapy and respiratory therapy support at home",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Level 3 home sleep studies",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Palliative care support",
                },
              },
            ],
          },
        },
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          description,
          about: {
            "@id": `${canonicalUrl}#service`,
          },
          isPartOf: {
            "@id": "https://www.excelcare.in/#website",
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.excelcare.in/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Services",
              item: "https://www.excelcare.in/services",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Homecare Services",
              item: canonicalUrl,
            },
          ],
        },
      ],
    };

    let ld = document.getElementById("homecare-page-schema");
    const createdLd = !ld;

    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "homecare-page-schema";
      document.head.appendChild(ld);
    }

    ld.textContent = JSON.stringify(schema);

    return () => {
      document.title = previousTitle;
      tags.forEach((tag) => tag?.remove());
      if (createdCanonical) canonical?.remove();
      if (createdLd) ld?.remove();
    };
  }, []);
}

function Label({ children, light = false }) {
  return <span className={`hc-label ${light ? "light" : ""}`}>{children}</span>;
}

export default function HomecareServicesPage() {
  useHomecareSEO();
  const [activeTopic, setActiveTopic] = useState("nursing");
  const active = serviceTopics.find((item) => item.id === activeTopic) || serviceTopics[0];

  return (
    <>
      <main className="homecare-page compact-homecare">
        <section className="homecare-hero">
          <img className="hero-bg" src={homecareHero} alt="" aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />

          <div className="hc-container hero-grid">
            <div className="hero-copy">
              <Label light>Homecare · Nursing · Diagnostics</Label>
              <h1>Healthcare Support Brought Closer to Home</h1>
              <p>
                Excelcare Hospital in Banashankari, South Bangalore offers selected homecare services
                for lab collection, nursing support, medicine delivery and clinically suitable home visits.
              </p>

              <div className="hero-actions">
                <Link to="/book-appointment" className="btn primary">
                  Request Homecare Support
                </Link>
                <a href="tel:08049058810" className="btn outline">
                  Call 080 4905 8810
                </a>
              </div>

              <div className="mobile-offerings" aria-label="Homecare services offered">
                {highlights.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="hero-panel">
              <span>Available support</span>
              <div className="hero-pills">
                {highlights.slice(0, 4).map((item) => <b key={item}>{item}</b>)}
              </div>
            </div>
          </div>
        </section>

        <section className="compact-overview">
          <div className="hc-container overview-grid">
            <div>
              <Label>Homecare Overview</Label>
              <h2>Care support designed for comfort and continuity.</h2>
              <p>
                Homecare can help when repeated hospital travel is difficult or when selected
                follow-up care is needed. Services are arranged after checking clinical suitability
                and team availability.
              </p>
            </div>

            <div className="important-note">
              <strong>Important</strong>
              <p>Emergency symptoms should not be managed at home. Call the hospital or visit emergency care.</p>
            </div>
          </div>
        </section>

        <section className="service-selector">
          <div className="hc-container">
            <div className="section-head">
              <Label>Explore Services</Label>
              <h2>Choose a service to view details.</h2>
            </div>

            <div className="service-tabs" role="tablist" aria-label="Homecare services">
              {serviceTopics.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTopic(item.id)}
                  className={activeTopic === item.id ? "active" : ""}
                  aria-selected={activeTopic === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="service-detail">
              <div className="service-image">
                <img src={activeTopic === "visits" ? homeImg : homecareImg} alt={`${active.title} at Excelcare Hospital, Banashankari, Bangalore`} />
              </div>
              <div className="service-copy">
                <span>{active.label}</span>
                <h3>{active.title}</h3>
                <p>{active.desc}</p>
                <div className="point-grid">
                  {active.points.map((point) => <b key={point}>{point}</b>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="compact-benefits">
          <div className="hc-container benefits-grid">
            <div>
              <Label>Why Homecare</Label>
              <h2>Less travel. Better continuity. Hospital-guided support.</h2>
            </div>

            <div className="benefit-points">
              <article>
                <strong>Convenient follow-up</strong>
                <p>Helpful after discharge or during ongoing treatment.</p>
              </article>
              <article>
                <strong>Reduced travel</strong>
                <p>Supports elderly patients and those with mobility limitations.</p>
              </article>
              <article>
                <strong>Coordinated care</strong>
                <p>Services are arranged with Excelcare’s clinical guidance.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="access-section">
          <div className="hc-container">
            <div className="section-head light">
              <Label light>How to Access</Label>
              <h2>Three simple steps.</h2>
            </div>

            <div className="steps-grid">
              {steps.map(([no, title, desc]) => (
                <article key={no}>
                  <span>{no}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta">
          <img src={homecareHero} alt="" aria-hidden="true" />
          <div className="final-overlay" aria-hidden="true" />
          <div className="hc-container final-grid">
            <div>
              <Label light>Homecare Services</Label>
              <h2>Need care support at home?</h2>
              <p>Connect with Excelcare Hospital to check availability and suitability.</p>
            </div>
            <div className="hero-actions">
              <Link to="/book-appointment" className="btn primary">Request Support</Link>
              <a href="tel:08049058810" className="btn outline">Call Hospital</a>
            </div>
          </div>
        </section>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=DM+Serif+Display&display=swap');

          .homecare-page, .homecare-page * { box-sizing: border-box; }
          .homecare-page {
            overflow-x: hidden;
            background: ${C.paper};
            color: ${C.text};
            font-family: ${C.sans};
          }
          .hc-container { width: min(1180px, calc(100% - 40px)); margin: 0 auto; }
          .homecare-page h1, .homecare-page h2, .homecare-page h3 {
            margin-top: 0;
            font-family: ${C.serif};
            font-weight: 400;
            letter-spacing: -0.03em;
            line-height: 1.05;
          }
          .homecare-page p { margin-top: 0; color: ${C.muted}; line-height: 1.7; }
          .hc-label {
            display: inline-flex;
            margin-bottom: 16px;
            padding: 8px 13px;
            border-left: 4px solid ${C.gold};
            border-radius: 999px;
            background: ${C.cream};
            color: ${C.text};
            font-size: 10px;
            font-weight: 900;
            letter-spacing: .12em;
            text-transform: uppercase;
          }
          .hc-label.light { background: rgba(255,255,255,.14); color: #fff; }
          .btn {
            min-height: 50px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 0 22px;
            border-radius: 999px;
            text-decoration: none;
            font-size: 13px;
            font-weight: 900;
            transition: .25s ease;
          }
          .btn:hover { transform: translateY(-2px); }
          .btn.primary { background: ${C.gold}; color: ${C.tealDeep}; }
          .btn.outline { border: 1px solid rgba(255,255,255,.34); color: #fff; background: rgba(255,255,255,.1); }

          .homecare-hero {
            position: relative;
            min-height: 620px;
            display: flex;
            align-items: center;
            overflow: hidden;
            background: ${C.teal};
            color: #fff;
          }
          .hero-bg, .hero-overlay { position: absolute; inset: 0; width: 100%; height: 100%; }
          .hero-bg { object-fit: cover; }
          .hero-overlay {
            background: linear-gradient(90deg, rgba(3,56,61,.96), rgba(13,129,130,.82) 55%, rgba(13,129,130,.32));
          }
          .hero-grid {
            position: relative;
            z-index: 2;
            display: grid;
            grid-template-columns: 1.15fr .85fr;
            gap: 44px;
            align-items: center;
            padding: 110px 0 70px;
          }
          .hero-copy h1 { max-width: 760px; margin-bottom: 20px; color: #fff; font-size: clamp(46px, 6vw, 78px); }
          .hero-copy p { max-width: 640px; color: rgba(255,255,255,.9); font-size: 17px; }
          .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
          .hero-panel {
            padding: 28px;
            border: 1px solid rgba(255,255,255,.22);
            border-radius: 28px;
            background: rgba(255,255,255,.13);
            backdrop-filter: blur(18px);
          }
          .hero-panel > span { display: block; margin-bottom: 14px; color: rgba(255,255,255,.72); font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: .12em; }
          .hero-pills { display: grid; gap: 10px; }
          .hero-pills b {
            padding: 13px 15px;
            border-radius: 14px;
            background: rgba(255,255,255,.94);
            color: ${C.teal};
            font-size: 13px;
          }

          .compact-overview, .service-selector, .compact-benefits, .access-section, .final-cta { padding: 72px 0; }
          .overview-grid, .benefits-grid {
            display: grid;
            grid-template-columns: 1fr .8fr;
            gap: 34px;
            align-items: center;
          }
          .overview-grid h2, .section-head h2, .benefits-grid h2, .final-grid h2 {
            margin-bottom: 16px;
            color: ${C.teal};
            font-size: clamp(34px, 4vw, 54px);
          }
          .important-note {
            padding: 26px;
            border-radius: 24px;
            background: #fff;
            border: 1px solid ${C.border};
            box-shadow: ${C.shadow};
          }
          .important-note strong { color: ${C.teal}; font-size: 18px; }
          .important-note p { margin: 10px 0 0; }

          .service-selector { background: #fff; }
          .section-head { max-width: 760px; }
          .service-tabs { display: flex; gap: 10px; overflow-x: auto; padding: 6px 0 16px; margin-top: 26px; scrollbar-width: none; }
          .service-tabs::-webkit-scrollbar { display: none; }
          .service-tabs button {
            flex: 0 0 auto;
            border: 1px solid ${C.border};
            border-radius: 999px;
            padding: 12px 18px;
            background: #fff;
            color: ${C.text};
            font-weight: 800;
            cursor: pointer;
          }
          .service-tabs button.active { background: ${C.teal}; color: #fff; border-color: ${C.teal}; }
          .service-detail {
            display: grid;
            grid-template-columns: .9fr 1.1fr;
            gap: 28px;
            margin-top: 18px;
            padding: 22px;
            border-radius: 30px;
            background: ${C.tealSoft};
            border: 1px solid ${C.border};
          }
          .service-image { min-height: 340px; overflow: hidden; border-radius: 22px; }
          .service-image img { width: 100%; height: 100%; object-fit: cover; }
          .service-copy { align-self: center; padding: 12px; }
          .service-copy > span { color: ${C.teal}; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: .12em; }
          .service-copy h3 { margin: 10px 0 14px; color: ${C.teal}; font-size: clamp(30px, 3.5vw, 46px); }
          .point-grid { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 20px; }
          .point-grid b { padding: 10px 12px; border-radius: 999px; background: #fff; color: ${C.text}; font-size: 12px; border: 1px solid ${C.border}; }

          .benefit-points { display: grid; gap: 12px; }
          .benefit-points article {
            padding: 20px 22px;
            border-radius: 20px;
            background: #fff;
            border: 1px solid ${C.border};
          }
          .benefit-points strong { color: ${C.teal}; font-size: 17px; }
          .benefit-points p { margin: 7px 0 0; }

          .access-section {
            background: linear-gradient(135deg, ${C.tealDeep}, ${C.teal});
            color: #fff;
          }
          .section-head.light h2 { color: #fff; }
          .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 30px; }
          .steps-grid article {
            padding: 24px;
            border-radius: 22px;
            background: rgba(255,255,255,.12);
            border: 1px solid rgba(255,255,255,.18);
          }
          .steps-grid span { display: inline-flex; margin-bottom: 15px; color: ${C.gold}; font-weight: 900; }
          .steps-grid h3 { margin-bottom: 10px; color: #fff; font-size: 25px; }
          .steps-grid p { margin: 0; color: rgba(255,255,255,.78); }

          .final-cta { position: relative; overflow: hidden; background: ${C.teal}; color: #fff; }
          .final-cta > img, .final-overlay { position: absolute; inset: 0; width: 100%; height: 100%; }
          .final-cta > img { object-fit: cover; opacity: .28; }
          .final-overlay { background: linear-gradient(90deg, rgba(3,56,61,.96), rgba(13,129,130,.84)); }
          .final-grid {
            position: relative;
            z-index: 2;
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 30px;
            align-items: center;
          }
          .final-grid h2 { color: #fff; }
          .final-grid p { color: rgba(255,255,255,.82); }


          /* DESKTOP TITLE SIZE REDUCTION */
          @media (min-width: 901px) {
            .hero-copy h1 {
              font-size: clamp(44px, 4.6vw, 58px);
              line-height: 1.03;
            }

            .overview-grid h2,
            .section-head h2,
            .benefits-grid h2,
            .final-grid h2 {
              font-size: clamp(32px, 3.1vw, 44px);
              line-height: 1.08;
            }

            .service-copy h3 {
              font-size: clamp(27px, 2.7vw, 36px);
              line-height: 1.1;
            }

            .steps-grid h3 {
              font-size: 21px;
              line-height: 1.16;
            }
          }

          @media (max-width: 900px) {
            .hero-grid, .overview-grid, .service-detail, .benefits-grid, .final-grid { grid-template-columns: 1fr; }
            .homecare-hero { min-height: auto; }
            .hero-grid { padding: 96px 0 58px; }
            .hero-panel { display: none; }
            .service-image { min-height: 280px; }
            .steps-grid { grid-template-columns: 1fr; }
          }


          .mobile-offerings { display: none; }

          @media (max-width: 600px) {
            .homecare-hero { min-height: auto !important; }
            .hero-grid { padding: 54px 0 36px !important; }

            .hero-copy h1 {
              margin-bottom: 14px !important;
              font-size: 37px !important;
              line-height: 1.02 !important;
            }

            .hero-copy > p,
            .compact-overview,
            .compact-benefits,
            .service-copy > p,
            .steps-grid article > p,
            .final-grid p {
              display: none !important;
            }

            .mobile-offerings {
              display: grid !important;
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 8px;
              margin-top: 18px;
            }

            .mobile-offerings span {
              min-height: 42px;
              display: flex;
              align-items: center;
              padding: 9px 10px;
              border: 1px solid rgba(255,255,255,.24);
              border-radius: 12px;
              background: rgba(255,255,255,.12);
              color: #fff;
              font-size: 10.5px;
              font-weight: 800;
              line-height: 1.3;
            }

            .hero-actions {
              display: grid !important;
              grid-template-columns: 1fr 1fr !important;
              gap: 8px !important;
              margin-top: 18px !important;
            }

            .btn {
              width: 100% !important;
              min-height: 44px !important;
              padding: 0 10px !important;
              font-size: 10.5px !important;
              text-align: center !important;
            }

            .service-selector { padding: 34px 0 !important; }
            .section-head { margin-bottom: 12px !important; }
            .section-head h2 {
              margin-bottom: 0 !important;
              font-size: 29px !important;
              line-height: 1.05 !important;
            }

            .hc-label {
              margin-bottom: 9px !important;
              padding: 6px 10px !important;
              font-size: 8.5px !important;
            }

            .service-tabs {
              gap: 7px !important;
              margin-top: 14px !important;
              padding-bottom: 10px !important;
            }

            .service-tabs button {
              padding: 9px 12px !important;
              font-size: 10.5px !important;
            }

            .service-detail {
              display: block !important;
              margin-top: 8px !important;
              padding: 15px !important;
              border-radius: 18px !important;
            }

            .service-image { display: none !important; }
            .service-copy { padding: 0 !important; }
            .service-copy > span { font-size: 8.5px !important; }

            .service-copy h3 {
              margin: 6px 0 12px !important;
              font-size: 24px !important;
              line-height: 1.08 !important;
            }

            .point-grid {
              display: grid !important;
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 7px !important;
              margin-top: 0 !important;
            }

            .point-grid b {
              min-height: 40px;
              display: flex;
              align-items: center;
              padding: 8px 9px !important;
              border-radius: 11px !important;
              font-size: 10.5px !important;
              line-height: 1.25 !important;
            }

            .access-section { padding: 34px 0 !important; }
            .steps-grid {
              grid-template-columns: 1fr !important;
              gap: 8px !important;
              margin-top: 16px !important;
            }

            .steps-grid article {
              min-height: 62px;
              display: grid;
              grid-template-columns: 34px 1fr;
              align-items: center;
              gap: 10px;
              padding: 11px 13px !important;
              border-radius: 13px !important;
            }

            .steps-grid span {
              margin-bottom: 0 !important;
              font-size: 12px !important;
            }

            .steps-grid h3 {
              margin-bottom: 0 !important;
              font-size: 17px !important;
              line-height: 1.2 !important;
            }

            .final-cta { padding: 34px 0 !important; }
            .final-grid { gap: 14px !important; }
            .final-grid h2 {
              margin-bottom: 0 !important;
              font-size: 29px !important;
            }
          }

          @media (max-width: 600px) {
            .hc-container { width: min(100% - 24px, 1180px); }
            .compact-overview, .service-selector, .compact-benefits, .access-section, .final-cta { padding: 48px 0; }
            .hero-copy h1 { font-size: 38px; }
            .hero-copy p, .homecare-page p { font-size: 14px; line-height: 1.65; }
            .hero-actions { flex-direction: column; }
            .btn { width: 100%; }
            .overview-grid h2, .section-head h2, .benefits-grid h2, .final-grid h2 { font-size: 31px; }
            .service-detail { padding: 14px; border-radius: 22px; }
            .service-image { min-height: 220px; }
            .service-copy { padding: 8px; }
            .service-copy h3 { font-size: 29px; }
            .point-grid b { font-size: 11.5px; }
          }
        `}</style>
      </main>

      <ContactFooter />
    </>
  );
}
