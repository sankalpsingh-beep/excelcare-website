import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";

const C = {
  teal: "#0D8182",
  tealDark: "#06686A",
  tealDeep: "#03383D",
  gold: "#d7b56d",
  goldDark: "#b99545",
  paper: "#F7FBFA",
  light: "#E8F5F3",
  white: "#ffffff",
  text: "#03383D",
  muted: "#4A6B67",
  border: "rgba(13,129,130,0.16)",
  shadow: "0 32px 90px rgba(1, 50, 56, 0.16)",
  darkShadow: "0 38px 110px rgba(0, 0, 0, 0.28)",
  serif: '"DM Serif Display","Playfair Display",Georgia,serif',
  sans: '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};

const serviceLinks = [
  { title: "24/7 Emergency and Trauma Care", slug: "emergency-and-trauma" },
  { title: "ICU and Critical Care", slug: "icu-and-critical-care" },
  { title: "Operation Theatres", slug: "operation-theatres" },
  { title: "Homecare Services", slug: "homecare-services" },
  { title: "Laboratory Services", slug: "laboratory-services" },
  { title: "Pharmacy", slug: "pharmacy" },
  { title: "Radiology and Imaging", slug: "radiology-and-imaging" },
  { title: "Dialysis Unit", slug: "dialysis-unit" },
];

function useServiceSEO(page) {
  useEffect(() => {
    if (!page) return undefined;

    const prevTitle = document.title;
    const canonicalUrl = `https://www.excelcare.in/services/${page.slug}`;
    const description = page.summary;

    document.title = `${page.title} | Excelcare Hospital Bangalore`;

    const setMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
      return el;
    };

    const tags = [
      setMeta("name", "description", description),
      setMeta("name", "robots", "index, follow"),
      setMeta("property", "og:title", `${page.title} | Excelcare Hospital`),
      setMeta("property", "og:description", description),
      setMeta("property", "og:type", "website"),
      setMeta("property", "og:url", canonicalUrl),
      setMeta("property", "og:site_name", "Excelcare Hospital"),
      setMeta("name", "twitter:card", "summary_large_image"),
      setMeta("name", "twitter:title", `${page.title} | Excelcare Hospital`),
      setMeta("name", "twitter:description", description),
    ];

    let canonical = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Hospital",
          name: "Excelcare Hospital",
          url: "https://www.excelcare.in",
          telephone: "+91-80-4905-8810",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bangalore",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
        },
        {
          "@type": "MedicalWebPage",
          name: `${page.title} at Excelcare Hospital`,
          url: canonicalUrl,
          description,
          medicalAudience: "Patient",
          about: page.title,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.excelcare.in/" },
            { "@type": "ListItem", position: 2, name: "Services", item: "https://www.excelcare.in/services" },
            { "@type": "ListItem", position: 3, name: page.title, item: canonicalUrl },
          ],
        },
      ],
    };

    let ld = document.getElementById(`${page.slug}-service-ld-json`);
    const createdLd = !ld;
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = `${page.slug}-service-ld-json`;
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(schema);

    return () => {
      document.title = prevTitle;
      tags.forEach((tag) => tag?.parentNode?.removeChild(tag));
      if (createdCanonical && canonical?.parentNode) canonical.parentNode.removeChild(canonical);
      if (createdLd && ld?.parentNode) ld.parentNode.removeChild(ld);
    };
  }, [page]);
}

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

function Label({ children, light = false }) {
  return <span className={`ec-label ${light ? "light" : ""}`}>{children}</span>;
}

function ServiceHero({ page }) {
  return (
    <section className="service-hero">
      <div className="hero-bg-image">
        <img src={page.heroImage} alt="" aria-hidden="true" />
      </div>
      <div className="hero-shade" />
      <div className="hero-grid-pattern" aria-hidden="true" />

      <div className="ec-container service-hero-grid">
        <Reveal>
          <div className="hero-content">
            <Label light>{page.eyebrow}</Label>
            <h1>{page.title}</h1>
            <p>{page.summary}</p>

            <div className="hero-actions">
              <Link to="/book-appointment" className="ec-btn ec-btn-gold">
                Request an Appointment <span>→</span>
              </Link>
              <a href="tel:08049058810" className="ec-btn ec-btn-ghost">
                Call 080 4905 8810
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={130}>
          <div className="hero-info-card">
            <img src={page.featureImage} alt={`${page.title} at Excelcare Hospital`} />
            <div className="hero-info-overlay">
              <span>Excelcare Hospital</span>
              <strong>{page.heroPoints[0]}</strong>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="hero-points ec-container">
        {page.heroPoints.map((item, index) => (
          <Reveal delay={index * 65} key={item}>
            <div className="hero-point-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item}</strong>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function OverviewSection({ page }) {
  return (
    <section className="service-section section-light service-overview">
      <div className="motion-orb orb-a" />
      <div className="motion-orb orb-b" />

      <div className="ec-container overview-grid">
        <Reveal>
          <div className="premium-panel">
            <Label>Service Overview</Label>
            <h2>{page.introTitle}</h2>
            <p>{page.introText}</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="highlight-list-panel">
            <Label>Key Highlights</Label>
            <ul>
              {page.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DetailSection({ section, index, image }) {
  const dark = index % 2 === 0;

  return (
    <section className={`service-section ${dark ? "section-dark" : "section-light"}`}>
      <div className="service-bg-watermark" style={{ backgroundImage: `url(${image})` }} />
      <div className="ec-container detail-grid">
        <Reveal>
          <div className={dark ? "dark-copy" : "premium-panel"}>
<Label>{section.label}</Label>            <h2>{section.title}</h2>
            <p>{section.desc}</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={dark ? "points-panel dark" : "points-panel"}>
            {section.points.map((point, i) => (
              <div className="point-row" key={point}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <strong>{point}</strong>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesNavigation({ currentSlug }) {
  return (
    <section className="service-section section-light more-services-section">
      <div className="ec-container">
        <Reveal className="section-heading-center">
          <Label>Explore More Services</Label>
          <h2>Complete hospital support under one care network.</h2>
          <p>Move across Excelcare’s core service pages with a consistent premium experience.</p>
        </Reveal>

        <div className="more-services-grid">
          {serviceLinks
            .filter((item) => item.slug !== currentSlug)
            .map((item, index) => (
              <Reveal delay={index * 35} key={item.slug}>
                <Link to={`/services/${item.slug}`} className="more-service-card">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.title}</strong>
                  <small>View service →</small>
                </Link>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ page }) {
  return (
    <section className="final-service-cta">
      <div className="final-bg" style={{ backgroundImage: `url(${page.heroImage})` }} />
      <div className="final-overlay" />

      <div className="ec-container final-grid">
        <Reveal>
          <div>
            <Label light>{page.title}</Label>
            <h2>{page.cta}</h2>
            <p>Excelcare Hospital combines clinical expertise, hospital infrastructure and patient-focused guidance for safe, timely care.</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="final-actions">
            <Link to="/book-appointment" className="ec-btn ec-btn-gold">
              Request an Appointment <span>→</span>
            </Link>
            <a href="tel:08049058810" className="ec-btn ec-btn-ghost">
              Call Hospital
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function ServicePageLayout({ page }) {
  useServiceSEO(page);

  return (
    <>
      <main className="excelcare-services-page">
        <ServiceHero page={page} />
        <OverviewSection page={page} />
        {page.sections.map((section, index) => (
          <DetailSection section={section} index={index} image={page.featureImage} key={section.label} />
        ))}
        <ServicesNavigation currentSlug={page.slug} />
        <FinalCTA page={page} />
        <ServiceStyles />
      </main>
      <ContactFooter />
    </>
  );
}

export function ServiceStyles() {
  return (
    <style>{`
      /* =========================================================
   TEAL DOMINANT THEME OVERRIDE
   Use teal as major color across sections
   Gold only as small accent
   ========================================================= */

/* Main section backgrounds */
.light-section,
.white-section,
.soft-section,
.enhanced-intro,
.why-enhanced-section {
  background:
    radial-gradient(circle at 12% 10%, rgba(13,129,130,0.12), transparent 30%),
    linear-gradient(135deg, #ffffff 0%, #E8F5F3 48%, rgba(13,129,130,0.12) 100%) !important;
}

/* Dark teal sections */
.teal-section,
.section-dark,
.peritoneal-section,
.journey-section,
.urgent-section {
  background: linear-gradient(135deg, #0D8182 0%, #075F63 54%, #03383D 100%) !important;
}

/* Teal overlays */
.teal-overlay,
.final-overlay,
.dialysis-hero-shade {
  background:
    radial-gradient(circle at 78% 12%, rgba(255,255,255,0.12), transparent 34%),
    linear-gradient(
      90deg,
      rgba(3,56,61,0.96) 0%,
      rgba(13,129,130,0.92) 42%,
      rgba(13,129,130,0.62) 78%,
      rgba(13,129,130,0.32) 100%
    ) !important;
}

/* Main titles teal */
.dialysis-section-title h2,
.premium-panel h2,
.section-heading-center h2,
.ro-risk-box h3,
.why-list h3,
.why-feature-card h3,
.intro-right-panel article h3,
.service-row h3,
.ro-feature-grid h3 {
  color: #0D8182 !important;
}

/* Text cards with teal border/shadow */
.hemo-card,
.text-card-grid p,
.intro-right-panel article,
.why-feature-card,
.why-list article,
.service-row article,
.ro-feature-grid article,
.faq-item,
.image-card,
.need-image,
.statement-card,
.ro-risk-box,
.premium-panel,
.highlight-list-panel,
.points-panel {
  border-color: rgba(13,129,130,0.22) !important;
  box-shadow: 0 20px 54px rgba(13,129,130,0.10) !important;
}

/* Cards should feel teal, not plain white */
.hemo-card,
.intro-right-panel article,
.why-feature-card,
.service-row article,
.ro-feature-grid article,
.faq-item {
  background:
    linear-gradient(180deg, #ffffff 0%, rgba(232,245,243,0.72) 100%) !important;
}

/* Main feature cards teal */
.quote-card,
.intro-left-panel,
.why-feature-card.main,
.service-row article.teal-card,
.mini-quote,
.ro-badge {
  background: linear-gradient(150deg, #0D8182 0%, #075F63 58%, #03383D 100%) !important;
  color: #ffffff !important;
}

/* Text inside teal cards */
.quote-card h3,
.intro-left-panel h2,
.intro-left-panel p,
.why-feature-card.main h3,
.why-feature-card.main p,
.service-row article.teal-card h3,
.service-row article.teal-card p,
.mini-quote,
.ro-badge strong,
.ro-badge span {
  color: #ffffff !important;
}

/* Labels: teal base, gold only as side accent */
.dialysis-label,
.ec-label {
  background: rgba(13,129,130,0.10) !important;
  color: #0D8182 !important;
  border: 1px solid rgba(13,129,130,0.22) !important;
  border-left: 5px solid #d7b56d !important;
  box-shadow: 0 12px 28px rgba(13,129,130,0.10) !important;
}

.dialysis-label.light,
.ec-label.light {
  background: rgba(255,255,255,0.16) !important;
  color: #ffffff !important;
  border-color: rgba(255,255,255,0.26) !important;
  border-left-color: #d7b56d !important;
}

/* Numbers and bullets mostly teal */
.hemo-card span,
.service-row article > span,
.intro-right-panel article span,
.why-feature-card span,
.point-row span,
.dialysis-clean-list > div > span {
  background: #0D8182 !important;
  color: #ffffff !important;
}

/* Gold only for important accent */
.why-feature-card.main span,
.journey-grid span,
.dialysis-btn.primary,
.ec-btn-gold {
  background: #d7b56d !important;
  color: #ffffff !important;
}

/* Trust strip */
.trust-grid strong,
.dialysis-trust-strip strong {
  color: #0D8182 !important;
}

.trust-grid > div,
.dialysis-trust-strip .dialysis-container > div {
  background: linear-gradient(180deg, #ffffff 0%, rgba(232,245,243,0.78) 100%) !important;
}

/* Lists */
.dialysis-clean-list > div,
.highlight-list-panel li,
.point-row {
  background: rgba(13,129,130,0.08) !important;
  border-color: rgba(13,129,130,0.18) !important;
}

.dialysis-clean-list.light > div,
.points-panel.dark .point-row {
  background: rgba(255,255,255,0.16) !important;
  border-color: rgba(255,255,255,0.25) !important;
}

/* FAQ active */
.faq-item[open],
.dialysis-faq[open] {
  border-color: #0D8182 !important;
}

/* Buttons */
.dialysis-btn.outline,
.ec-btn-ghost {
  background: rgba(13,129,130,0.18) !important;
  border-color: rgba(255,255,255,0.35) !important;
  color: #ffffff !important;
}

.dialysis-btn.white-btn {
  background: #ffffff !important;
  color: #0D8182 !important;
  border-color: #ffffff !important;
}

/* Final CTA teal */
.final-cta,
.final-service-cta {
  background: #0D8182 !important;
}
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap');

      .excelcare-services-page, .excelcare-services-page * { box-sizing: border-box; }
      .excelcare-services-page { width: 100%; overflow-x: hidden; background: ${C.paper}; color: ${C.text}; font-family: ${C.sans}; -webkit-text-size-adjust: 100%; }
      .ec-container { width: min(1220px, calc(100% - 40px)); margin: 0 auto; }

      .ec-reveal { opacity: 0; transform: translateY(34px) scale(.985); transition: opacity .78s cubic-bezier(.16,1,.3,1), transform .78s cubic-bezier(.16,1,.3,1); will-change: transform, opacity; }
      .ec-reveal.in { opacity: 1; transform: translateY(0) scale(1); }

      .ec-label { display: inline-flex; align-items: center; gap: 10px; margin-bottom: 18px; padding: 9px 14px; border-radius: 999px; border: 1px solid rgba(215,181,109,.42); border-left: 5px solid ${C.gold}; background: rgba(255,255,255,.92); color: ${C.text}; font-size: 10.5px; font-weight: 900; letter-spacing: .13em; line-height: 1.25; text-transform: uppercase; box-shadow: 0 14px 30px rgba(1,50,56,.08); }
      .ec-label.light { background: rgba(255,255,255,.13); border-color: rgba(255,255,255,.24); border-left-color: ${C.gold}; color: #fff; box-shadow: none; }

      .ec-btn { min-height: 54px; padding: 0 26px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; font-size: 13px; font-weight: 900; letter-spacing: .01em; transition: transform .24s ease, box-shadow .24s ease, background .24s ease, color .24s ease; }
      .ec-btn:hover { transform: translateY(-3px); }
      .ec-btn span { transition: transform .24s ease; }
      .ec-btn:hover span { transform: translateX(3px); }
      .ec-btn-gold { background: ${C.gold}; color: #fff; box-shadow: 0 20px 48px rgba(215,181,109,.34); }
      .ec-btn-gold:hover { background: ${C.goldDark}; box-shadow: 0 26px 60px rgba(215,181,109,.44); }
      .ec-btn-ghost { background: rgba(255,255,255,.12); color: #fff; border: 1px solid rgba(255,255,255,.28); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
      .ec-btn-ghost:hover { background: rgba(255,255,255,.2); }

      .service-hero { position: relative; min-height: 92svh; padding: 118px 0 42px; display: flex; flex-direction: column; justify-content: center; background: ${C.teal}; color: #fff; overflow: hidden; isolation: isolate; }
      .hero-bg-image, .hero-bg-image img, .hero-shade, .hero-grid-pattern { position: absolute; inset: 0; }
      .hero-bg-image img { width: 100%; height: 100%; object-fit: cover; object-position: center; opacity: .22; filter: saturate(.92) contrast(1.04); }
      .hero-shade { z-index: 1; background: radial-gradient(circle at 78% 16%, rgba(215,181,109,.24), transparent 34%), linear-gradient(100deg, rgba(3,56,61,.98), rgba(13,129,130,.94) 56%, rgba(13,129,130,.72)); }
      .hero-grid-pattern { z-index: 2; opacity: .42; pointer-events: none; background-image: linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px); background-size: 46px 46px; animation: serviceGridMove 22s linear infinite; }
      @keyframes serviceGridMove { from { background-position: 0 0, 0 0; } to { background-position: 92px 92px, -92px 92px; } }

      .service-hero-grid { position: relative; z-index: 3; display: grid; grid-template-columns: .94fr 1.06fr; gap: 60px; align-items: center; }
      .hero-content h1 { max-width: 760px; margin: 0; color: #fff; font-family: ${C.serif}; font-size: clamp(40px, 5.6vw, 78px); font-weight: 400; letter-spacing: -.035em; line-height: 1.02; }
      .hero-content p { max-width: 660px; margin: 24px 0 0; color: rgba(255,255,255,.86); font-size: 16.5px; line-height: 1.82; font-weight: 500; }
      .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }

      .hero-info-card { position: relative; min-height: 560px; overflow: hidden; border-radius: 34px; border: 1px solid rgba(255,255,255,.24); box-shadow: ${C.darkShadow}; background: rgba(255,255,255,.1); }
      .hero-info-card img { width: 100%; height: 560px; object-fit: cover; object-position: center top; display: block; transition: transform .9s ease, filter .9s ease; }
      .hero-info-card:hover img { transform: scale(1.045); filter: saturate(1.04) contrast(1.04); }
      .hero-info-card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(3,56,61,.08), rgba(3,56,61,.7)); pointer-events: none; }
      .hero-info-overlay { position: absolute; left: 22px; right: 22px; bottom: 22px; z-index: 2; padding: 22px; border-radius: 22px; background: rgba(13,129,130,.88); border: 1px solid rgba(255,255,255,.24); color: #fff; backdrop-filter: blur(18px) saturate(160%); -webkit-backdrop-filter: blur(18px) saturate(160%); }
      .hero-info-overlay span { display: block; color: rgba(255,255,255,.78); font-size: 10px; font-weight: 900; letter-spacing: .13em; text-transform: uppercase; }
      .hero-info-overlay strong { display: block; margin-top: 9px; color: #fff; font-family: ${C.serif}; font-size: 28px; font-weight: 400; line-height: 1.12; }

      .hero-points { position: relative; z-index: 4; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 48px; }
      .hero-point-card { min-height: 106px; padding: 22px; border-radius: 24px; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.24); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 26px 60px rgba(0,0,0,.13); transition: transform .28s ease, background .28s ease; }
      .hero-point-card:hover { transform: translateY(-5px); background: rgba(255,255,255,.22); }
      .hero-point-card span { display: block; margin-bottom: 12px; color: ${C.gold}; font-size: 12px; font-weight: 900; letter-spacing: .12em; }
      .hero-point-card strong { color: #fff; font-size: 15px; line-height: 1.45; }

      .service-section { position: relative; padding: 96px 0; overflow: hidden; }
      .section-light { background: linear-gradient(135deg, ${C.paper} 0%, ${C.light} 52%, #fff 100%); }
      .section-dark { background: linear-gradient(135deg, ${C.tealDeep} 0%, ${C.teal} 58%, ${C.tealDark} 100%); color: #fff; isolation: isolate; }
      .motion-orb { position: absolute; width: 380px; height: 380px; border-radius: 50%; pointer-events: none; filter: blur(5px); animation: softServiceFloat 8s ease-in-out infinite; }
      .orb-a { top: -170px; right: -120px; background: radial-gradient(circle, rgba(13,129,130,.18), transparent 68%); }
      .orb-b { left: -160px; bottom: -180px; background: radial-gradient(circle, rgba(215,181,109,.16), transparent 70%); animation-delay: -3s; }
      @keyframes softServiceFloat { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(24px,-18px,0) scale(1.06); } }

      .overview-grid, .detail-grid, .final-grid { position: relative; z-index: 2; display: grid; grid-template-columns: .95fr 1.05fr; gap: 36px; align-items: center; }
      .premium-panel, .highlight-list-panel, .points-panel { position: relative; padding: 38px; border-radius: 30px; background: rgba(255,255,255,.94); border: 1px solid ${C.border}; box-shadow: ${C.shadow}; backdrop-filter: blur(22px) saturate(160%); -webkit-backdrop-filter: blur(22px) saturate(160%); }
      .premium-panel h2, .highlight-list-panel h2, .dark-copy h2, .section-heading-center h2, .final-grid h2 { margin: 0; color: ${C.teal}; font-family: ${C.serif}; font-size: clamp(30px, 3.6vw, 52px); font-weight: 400; letter-spacing: -.03em; line-height: 1.08; }
      .premium-panel p, .dark-copy p, .section-heading-center p, .final-grid p { margin: 20px 0 0; color: ${C.muted}; font-size: 15px; line-height: 1.84; font-weight: 500; }
      .highlight-list-panel ul { display: grid; gap: 12px; padding: 0; margin: 0; list-style: none; }
      .highlight-list-panel li { position: relative; min-height: 58px; display: flex; align-items: center; padding: 15px 16px 15px 44px; border-radius: 16px; background: rgba(13,129,130,.07); color: ${C.text}; font-size: 14px; font-weight: 800; line-height: 1.45; border: 1px solid rgba(13,129,130,.1); }
      .highlight-list-panel li::before { content: ""; position: absolute; left: 18px; width: 9px; height: 9px; border-radius: 50%; background: ${C.gold}; box-shadow: 0 0 0 6px rgba(215,181,109,.16); }

      .service-bg-watermark { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: .09; filter: saturate(.9); pointer-events: none; }
      .section-dark .service-bg-watermark { opacity: .13; }
      .dark-copy { position: relative; z-index: 2; padding: 38px; }
      .dark-copy h2, .dark-copy p { color: #fff; }
      .dark-copy p { color: rgba(255,255,255,.84); }
      .points-panel { display: grid; gap: 12px; }
      .points-panel.dark { background: rgba(255,255,255,.12); border-color: rgba(255,255,255,.2); box-shadow: ${C.darkShadow}; }
      .point-row { display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; min-height: 66px; padding: 16px 18px; border-radius: 18px; background: rgba(255,255,255,.86); border: 1px solid rgba(13,129,130,.12); transition: transform .24s ease, box-shadow .24s ease; }
      .points-panel.dark .point-row { background: rgba(255,255,255,.13); border-color: rgba(255,255,255,.18); }
      .point-row:hover { transform: translateY(-3px); box-shadow: 0 20px 50px rgba(1,50,56,.12); }
      .point-row span { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; background: ${C.teal}; color: #fff; font-size: 11px; font-weight: 900; letter-spacing: .06em; }
      .points-panel.dark .point-row span { background: ${C.gold}; }
      .point-row strong { color: ${C.text}; font-size: 14px; line-height: 1.45; }
      .points-panel.dark .point-row strong { color: #fff; }

      .section-heading-center { max-width: 820px; margin: 0 auto 42px; text-align: center; }
      .section-heading-center h2 { color: ${C.teal}; }
      .more-services-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
      .more-service-card { min-height: 190px; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; border-radius: 22px; background: #fff; border: 1px solid ${C.border}; text-decoration: none; color: ${C.text}; box-shadow: 0 18px 52px rgba(1,50,56,.08); transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease; }
      .more-service-card:hover { transform: translateY(-6px); box-shadow: 0 32px 82px rgba(1,50,56,.14); border-color: rgba(13,129,130,.32); }
      .more-service-card span { color: ${C.gold}; font-size: 12px; font-weight: 900; }
      .more-service-card strong { color: ${C.teal}; font-family: ${C.serif}; font-size: 22px; font-weight: 400; line-height: 1.18; }
      .more-service-card small { color: ${C.teal}; font-weight: 900; }

      .final-service-cta { position: relative; padding: 96px 0; color: #fff; background: ${C.teal}; overflow: hidden; isolation: isolate; }
      .final-bg, .final-overlay { position: absolute; inset: 0; }
      .final-bg { background-size: cover; background-position: center; opacity: .16; filter: saturate(.9); }
      .final-overlay { background: linear-gradient(135deg, rgba(3,56,61,.96), rgba(13,129,130,.92)); }
      .final-grid { grid-template-columns: 1fr auto; }
      .final-grid h2, .final-grid p { color: #fff; }
      .final-grid p { max-width: 680px; color: rgba(255,255,255,.84); }
      .final-actions { display: grid; gap: 12px; min-width: 230px; }

      @media (max-width: 1120px) { .service-hero-grid, .overview-grid, .detail-grid, .final-grid { grid-template-columns: 1fr; } .hero-info-card { max-width: 720px; width: 100%; margin: 0 auto; } .more-services-grid { grid-template-columns: repeat(3, 1fr); } }
      @media (max-width: 900px) { .hero-points { grid-template-columns: 1fr; } .more-services-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 760px) { .ec-container { width: min(100% - 28px, 1220px); } .service-hero { min-height: auto; padding: 82px 0 36px; } .service-hero-grid { gap: 34px; } .hero-content h1 { font-size: 38px; line-height: 1.05; } .hero-content p, .premium-panel p, .dark-copy p, .section-heading-center p, .final-grid p { font-size: 14px; line-height: 1.72; } .hero-actions, .final-actions { grid-template-columns: 1fr; display: grid; width: 100%; } .ec-btn { width: 100%; min-height: 50px; padding: 0 18px; } .hero-info-card, .hero-info-card img { min-height: 360px; height: 360px; border-radius: 24px; } .hero-info-overlay { left: 14px; right: 14px; bottom: 14px; padding: 16px; border-radius: 18px; } .hero-info-overlay strong { font-size: 22px; } .service-section, .final-service-cta { padding: 66px 0; } .premium-panel, .highlight-list-panel, .points-panel, .dark-copy { padding: 24px; border-radius: 24px; } .premium-panel h2, .highlight-list-panel h2, .dark-copy h2, .section-heading-center h2, .final-grid h2 { font-size: 32px; } .hero-point-card { min-height: auto; padding: 18px; border-radius: 20px; } .highlight-list-panel li { min-height: auto; padding: 14px 14px 14px 40px; font-size: 13px; } .point-row { min-height: auto; padding: 14px; border-radius: 16px; } .point-row span { width: 36px; height: 36px; border-radius: 12px; } .point-row strong { font-size: 13.2px; } .more-services-grid { grid-template-columns: 1fr; } .more-service-card { min-height: 150px; } }
      @media (max-width: 430px) { .ec-container { width: min(100% - 22px, 1220px); } .hero-content h1 { font-size: 32px; } .premium-panel h2, .highlight-list-panel h2, .dark-copy h2, .section-heading-center h2, .final-grid h2 { font-size: 27px; } .hero-info-card, .hero-info-card img { min-height: 310px; height: 310px; } .ec-label { font-size: 9px; letter-spacing: .1em; padding: 8px 11px; } }
      /* =========================================================
   FINAL LIGHT TEAL OVERRIDE — MUST STAY AT BOTTOM
   Removes dark gradient sections
   ========================================================= */

.excelcare-services-page .service-section,
.excelcare-services-page .section-light,
.excelcare-services-page .section-dark,
.excelcare-services-page .service-overview,
.excelcare-services-page .more-services-section {
  background:
    radial-gradient(circle at 12% 10%, rgba(13,129,130,0.10), transparent 30%),
    linear-gradient(
      135deg,
      #ffffff 0%,
      #E8F5F3 50%,
      rgba(13,129,130,0.12) 100%
    ) !important;
  color: #03383D !important;
}

/* remove dark overlay feel */
.excelcare-services-page .section-dark {
  isolation: auto !important;
}

.excelcare-services-page .section-dark .service-bg-watermark,
.excelcare-services-page .service-bg-watermark {
  opacity: 0.035 !important;
  filter: grayscale(1) saturate(0.3) !important;
}

/* convert dark-copy into light card */
.excelcare-services-page .dark-copy {
  padding: 38px !important;
  border-radius: 30px !important;
  background: rgba(255,255,255,0.96) !important;
  border: 1px solid rgba(13,129,130,0.18) !important;
  box-shadow: 0 28px 78px rgba(13,129,130,0.12) !important;
  backdrop-filter: blur(22px) saturate(160%) !important;
  -webkit-backdrop-filter: blur(22px) saturate(160%) !important;
}

.excelcare-services-page .dark-copy h2,
.excelcare-services-page .dark-copy p {
  color: #03383D !important;
}

.excelcare-services-page .dark-copy h2,
.excelcare-services-page .premium-panel h2,
.excelcare-services-page .highlight-list-panel h2,
.excelcare-services-page .section-heading-center h2 {
  color: #0D8182 !important;
}

.excelcare-services-page .dark-copy p,
.excelcare-services-page .premium-panel p,
.excelcare-services-page .section-heading-center p {
  color: #4A6B67 !important;
}

/* labels in light sections */
.excelcare-services-page .section-dark .ec-label,
.excelcare-services-page .dark-copy .ec-label,
.excelcare-services-page .ec-label.light {
  background: rgba(13,129,130,0.10) !important;
  color: #0D8182 !important;
  border: 1px solid rgba(13,129,130,0.22) !important;
  border-left: 5px solid #d7b56d !important;
  box-shadow: 0 12px 28px rgba(13,129,130,0.10) !important;
}

/* panels */
.excelcare-services-page .premium-panel,
.excelcare-services-page .highlight-list-panel,
.excelcare-services-page .points-panel,
.excelcare-services-page .points-panel.dark {
  background: rgba(255,255,255,0.96) !important;
  border: 1px solid rgba(13,129,130,0.18) !important;
  box-shadow: 0 28px 78px rgba(13,129,130,0.12) !important;
}

/* point cards */
.excelcare-services-page .point-row,
.excelcare-services-page .points-panel.dark .point-row,
.excelcare-services-page .highlight-list-panel li {
  background: rgba(13,129,130,0.08) !important;
  border: 1px solid rgba(13,129,130,0.16) !important;
}

.excelcare-services-page .point-row span,
.excelcare-services-page .points-panel.dark .point-row span {
  background: #0D8182 !important;
  color: #ffffff !important;
}

.excelcare-services-page .point-row strong,
.excelcare-services-page .points-panel.dark .point-row strong {
  color: #03383D !important;
}

/* more services */
.excelcare-services-page .more-service-card {
  background:
    linear-gradient(
      180deg,
      #ffffff 0%,
      rgba(232,245,243,0.86) 100%
    ) !important;
  border-color: rgba(13,129,130,0.18) !important;
}

.excelcare-services-page .more-service-card strong,
.excelcare-services-page .more-service-card small {
  color: #0D8182 !important;
}

/* keep hero and final CTA teal, but not black */
.excelcare-services-page .service-hero,
.excelcare-services-page .final-service-cta {
  background: #0D8182 !important;
}

.excelcare-services-page .hero-shade {
  background:
    radial-gradient(circle at 78% 16%, rgba(255,255,255,0.12), transparent 34%),
    linear-gradient(
      100deg,
      rgba(13,129,130,0.96),
      rgba(13,129,130,0.90) 56%,
      rgba(13,129,130,0.70)
    ) !important;
}

.excelcare-services-page .final-overlay {
  background:
    linear-gradient(
      135deg,
      rgba(13,129,130,0.96),
      rgba(13,129,130,0.88)
    ) !important;
}
    /* FIX: LABEL/TAGS VISIBILITY ON TEAL / DARK SECTIONS */
.excelcare-services-page .service-hero .ec-label.light,
.excelcare-services-page .final-service-cta .ec-label.light,
.excelcare-services-page .section-dark .ec-label,
.excelcare-services-page .section-dark .ec-label.light,
.excelcare-services-page .final-grid .ec-label,
.excelcare-services-page .hero-content .ec-label {
  background: rgba(255, 255, 255, 0.18) !important;
  color: #ffffff !important;
  border: 1px solid rgba(255, 255, 255, 0.32) !important;
  border-left: 5px solid #d7b56d !important;
  box-shadow: none !important;
  backdrop-filter: blur(14px) !important;
  -webkit-backdrop-filter: blur(14px) !important;
}

/* make sure text inside label is fully visible */
.excelcare-services-page .ec-label,
.excelcare-services-page .ec-label.light {
  opacity: 1 !important;
  visibility: visible !important;
}

/* if label appears inside light cards, keep it teal */
.excelcare-services-page .premium-panel .ec-label,
.excelcare-services-page .highlight-list-panel .ec-label,
.excelcare-services-page .points-panel .ec-label,
.excelcare-services-page .dark-copy .ec-label {
  background: rgba(13,129,130,0.10) !important;
  color: #0D8182 !important;
  border: 1px solid rgba(13,129,130,0.22) !important;
  border-left: 5px solid #d7b56d !important;
}
  /* =========================================================
   FINAL TAG / LABEL VISIBILITY FIX FOR ALL SERVICE PAGES
   ========================================================= */

/* Default tag on light/white cards */
.excelcare-services-page .ec-label {
  display: inline-flex !important;
  align-items: center !important;
  width: fit-content !important;
  max-width: 100% !important;
  padding: 9px 14px !important;
  border-radius: 999px !important;
  background: rgba(13, 129, 130, 0.10) !important;
  color: #0D8182 !important;
  border: 1px solid rgba(13, 129, 130, 0.22) !important;
  border-left: 5px solid #d7b56d !important;
  font-size: 10.5px !important;
  font-weight: 900 !important;
  letter-spacing: 0.13em !important;
  line-height: 1.25 !important;
  text-transform: uppercase !important;
  opacity: 1 !important;
  visibility: visible !important;
  box-shadow: 0 12px 28px rgba(13, 129, 130, 0.10) !important;
}

/* Tag inside hero, final CTA, and real dark/teal backgrounds */
.excelcare-services-page .service-hero .ec-label,
.excelcare-services-page .service-hero .ec-label.light,
.excelcare-services-page .final-service-cta .ec-label,
.excelcare-services-page .final-service-cta .ec-label.light {
  background: rgba(255, 255, 255, 0.18) !important;
  color: #ffffff !important;
  border: 1px solid rgba(255, 255, 255, 0.32) !important;
  border-left: 5px solid #d7b56d !important;
  box-shadow: none !important;
  backdrop-filter: blur(14px) !important;
  -webkit-backdrop-filter: blur(14px) !important;
}

/* Tags inside light cards that were earlier section-dark */
.excelcare-services-page .dark-copy .ec-label,
.excelcare-services-page .premium-panel .ec-label,
.excelcare-services-page .highlight-list-panel .ec-label,
.excelcare-services-page .points-panel .ec-label {
  background: rgba(13, 129, 130, 0.10) !important;
  color: #0D8182 !important;
  border: 1px solid rgba(13, 129, 130, 0.22) !important;
  border-left: 5px solid #d7b56d !important;
}

/* Fix the crescent-like issue: make left accent normal and visible */
.excelcare-services-page .ec-label::before,
.excelcare-services-page .ec-label::after {
  display: none !important;
  content: none !important;
}

/* Mobile tag readability */
@media (max-width: 760px) {
  .excelcare-services-page .ec-label {
    font-size: 9px !important;
    letter-spacing: 0.10em !important;
    padding: 8px 12px !important;
  }
}
      @media (prefers-reduced-motion: reduce) { .ec-reveal { opacity: 1 !important; transform: none !important; transition: none !important; } .hero-grid-pattern, .motion-orb { animation: none !important; } .ec-btn, .hero-info-card img, .point-row, .more-service-card { transition: none !important; } }
    `}
    
    </style>
  );
}

export { Label, Reveal, serviceLinks, C };
