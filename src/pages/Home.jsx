import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import HeroSection from "../components/home/HeroSection";

const QuickActionGrid = lazy(() => import("../components/home/Quickactiongrid"));
const SpecialtiesSection = lazy(() => import("../components/home/SpecialtiesSection"));
const ConsultantCards = lazy(() => import("../components/home/ConsultantCards"));
const WhyChooseSection = lazy(() => import("../components/home/WhyChooseSection"));
const PatientTestimonials = lazy(() => import("../components/home/Patienttestimonials"));
const ContactFooter = lazy(() => import("../components/home/ContactFooter"));

const EXCELCARE_MAP_SHARE_URL = "https://share.google/frsubKtuZNmgHIalI";
const EXCELCARE_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Excelcare+Hospital+Banashankari+Bangalore&output=embed";

function SectionFallback({ minHeight = 500 }) {
  return (
    <div
      className="home-section-fallback"
      style={{ minHeight }}
      aria-hidden="true"
    />
  );
}

function StableLazySection({ children, minHeight }) {
  return (
    <section className="home-lazy-section" style={{ minHeight }}>
      <Suspense fallback={<SectionFallback minHeight={minHeight} />}>
        {children}
      </Suspense>
    </section>
  );
}

function LocationMapSection() {
  return (
    <section className="home-location-section" aria-labelledby="home-location-title">
      <div className="home-location-container">
        <div className="home-location-copy">
          <p className="home-location-kicker">Visit Excelcare</p>
          <h2 id="home-location-title">Find Us Easily</h2>
          <p>
            Get directions to Excelcare Hospital and plan your visit with ease.
          </p>

          <a
            href={EXCELCARE_MAP_SHARE_URL}
            target="_blank"
            rel="noreferrer"
            className="home-location-button"
          >
            Get Directions
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="home-location-map-wrap">
          <iframe
            title="Excelcare Hospital location map"
            src={EXCELCARE_MAP_EMBED_URL}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}


function NayarupaAnnouncementPopup({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="nayarupa-popup-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nayarupa-popup-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="nayarupa-popup">
        <button
          type="button"
          className="nayarupa-popup-close"
          onClick={onClose}
          aria-label="Close announcement"
          title="Close"
        >
          ×
        </button>

        <div className="nayarupa-popup-kicker">New Announcement</div>

        <h2 id="nayarupa-popup-title">
          NAYARUPA
          <span>Plastic & Reconstructive Surgery</span>
        </h2>

        <p className="nayarupa-popup-subtitle">
          Reconstruct • Restore • Renew
        </p>

        <p className="nayarupa-popup-copy">
          Excelcare Hospital, in collaboration with Nypunya Plastic Surgery LLP,
          introduces NAYARUPA — dedicated plastic and reconstructive surgery services.
        </p>

        <div className="nayarupa-popup-actions">
          <Link
            to="/announcements"
            className="nayarupa-popup-primary"
            onClick={onClose}
          >
            View Announcement <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            className="nayarupa-popup-secondary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const pageRef = useRef(null);
  const quickActionEndRef = useRef(null);
  const nayarupaShownRef = useRef(false);
  const [showNayarupaPopup, setShowNayarupaPopup] = useState(false);


  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const handleWheel = (event) => {
      const { deltaX, deltaY } = event;

      if (event.ctrlKey || Math.abs(deltaX) >= Math.abs(deltaY)) return;

      event.preventDefault();
      event.stopPropagation();
      window.scrollBy({ top: deltaY, left: 0, behavior: "auto" });
    };

    page.addEventListener("wheel", handleWheel, {
      capture: true,
      passive: false,
    });

    return () => {
      page.removeEventListener("wheel", handleWheel, { capture: true });
    };
  }, []);

  useEffect(() => {
    const target = quickActionEndRef.current;
    if (!target) return undefined;

    const openPopup = () => {
      if (nayarupaShownRef.current) return;

      nayarupaShownRef.current = true;
      setShowNayarupaPopup(true);
    };

    if (!("IntersectionObserver" in window)) {
      const fallbackTimer = window.setTimeout(openPopup, 900);
      return () => window.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        openPopup();
        observer.disconnect();
      },
      {
        threshold: 0,
        rootMargin: "0px 0px 12% 0px",
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showNayarupaPopup) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowNayarupaPopup(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [showNayarupaPopup]);

  return (
    <div ref={pageRef} className="home-page">
      <style>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        html {
          width: 100%;
          min-width: 320px;
          -webkit-text-size-adjust: 100%;
          text-size-adjust: 100%;
          scroll-behavior: auto;
          overflow-x: clip;
          overflow-y: auto;
        }

        body {
          width: 100%;
          min-width: 320px;
          min-height: 100vh;
          margin: 0;
          padding-bottom: 0;
          overflow-x: clip;
          overflow-y: auto;
          overscroll-behavior-y: auto;
          background: #ffffff;
          color: #1a1a1a;
          font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        #root {
          width: 100%;
          min-height: 100vh;
          overflow-x: clip;
          overflow-y: visible;
        }

        .navbar-sticky-shell {
          position: -webkit-sticky !important;
          position: sticky !important;
          top: 0 !important;
          right: 0;
          left: 0;
          z-index: 9999 !important;
          width: 100%;
          transform: none;
          isolation: isolate;
        }

        .navbar-main-header,
        .navbar-utility-bar {
          position: relative;
          z-index: 2;
        }

        .navbar-mobile-menu {
          z-index: 10000;
        }

        img,
        video {
          display: block;
          max-width: 100%;
        }

        .home-hero-scroll-safe {
          position: relative;
          width: 100%;
          touch-action: pan-y;
          overscroll-behavior-y: auto;
        }

        .home-hero-scroll-safe canvas,
        .home-hero-scroll-safe video,
        .home-hero-scroll-safe iframe {
          pointer-events: none !important;
          touch-action: pan-y !important;
        }

        .home-hero-scroll-safe a,
        .home-hero-scroll-safe button,
        .home-hero-scroll-safe input,
        .home-hero-scroll-safe select,
        .home-hero-scroll-safe textarea,
        .home-hero-scroll-safe [role="button"] {
          pointer-events: auto !important;
        }

        .home-lazy-section {
          position: relative;
          width: 100%;
          overflow-anchor: none;
          contain: layout style;
        }

        .home-section-fallback {
          width: 100%;
          background: linear-gradient(
            180deg,
            rgba(13, 129, 130, 0.025),
            rgba(13, 129, 130, 0.045)
          );
        }

        /* =====================================================
           HOMEPAGE LOCATION MAP
        ===================================================== */
        .home-location-section {
          width: 100%;
          padding: 72px 24px;
          background: #f4f9f8;
          border-top: 1px solid rgba(13, 129, 130, 0.14);
        }

        .home-location-container {
          width: min(1280px, 100%);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(280px, 0.42fr) minmax(0, 1fr);
          overflow: hidden;
          border: 1px solid rgba(13, 129, 130, 0.18);
          border-radius: 22px;
          background: #ffffff;
          box-shadow: 0 20px 50px rgba(13, 129, 130, 0.12);
        }

        .home-location-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 48px 42px;
          background: #0D8182;
        }

        .home-location-kicker {
          margin: 0 0 10px;
          color: #D7B56D;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        .home-location-copy h2 {
          margin: 0;
          color: #ffffff;
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
          font-size: clamp(40px, 4vw, 56px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -0.02em;
        }

        .home-location-copy p:not(.home-location-kicker) {
          margin: 18px 0 24px;
          color: rgba(255, 255, 255, 0.86);
          font-size: 16px;
          line-height: 1.65;
        }

        .home-location-button {
          width: fit-content;
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 20px;
          border-radius: 999px;
          background: #D7B56D;
          color: #0D8182;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 10px 22px rgba(0, 0, 0, 0.12);
          transition: transform 180ms ease, background 180ms ease;
        }

        .home-location-button:hover {
          transform: translateY(-2px);
          background: #ffffff;
        }

        .home-location-map-wrap {
          min-height: 420px;
          background: #e7f1ef;
        }

        .home-location-map-wrap iframe {
          display: block;
          width: 100%;
          min-height: 420px;
        }

        @media (max-width: 900px) {
          .home-location-section {
            padding: 54px 18px;
          }

          .home-location-container {
            grid-template-columns: 1fr;
          }

          .home-location-copy {
            padding: 36px 30px;
          }

          .home-location-map-wrap,
          .home-location-map-wrap iframe {
            min-height: 360px;
          }
        }

        @media (max-width: 600px) {
          .home-location-section {
            padding: 36px 12px;
          }

          .home-location-container {
            border-radius: 16px;
          }

          .home-location-copy {
            padding: 28px 22px;
          }

          .home-location-copy h2 {
            font-size: 36px;
          }

          .home-location-copy p:not(.home-location-kicker) {
            margin: 14px 0 20px;
            font-size: 15px;
          }

          .home-location-button {
            width: 100%;
          }

          .home-location-map-wrap,
          .home-location-map-wrap iframe {
            min-height: 320px;
          }
        }

        @media (max-width: 1280px) {
          .navbar-sticky-shell {
            position: -webkit-sticky !important;
            position: sticky !important;
            top: 0 !important;
            z-index: 9999 !important;
          }
        }

        @media (max-width: 768px) {
          .navbar-sticky-shell {
            position: -webkit-sticky !important;
            position: sticky !important;
            top: 0 !important;
            z-index: 9999 !important;
          }
        }

        @media (max-width: 480px) {
          .navbar-sticky-shell {
            position: -webkit-sticky !important;
            position: sticky !important;
            top: 0 !important;
            z-index: 9999 !important;
          }
        }



        /* =====================================================
           NAYARUPA ANNOUNCEMENT POPUP
        ===================================================== */
        .nayarupa-popup-backdrop {
          position: fixed;
          inset: 0;
          z-index: 12000;
          display: grid;
          justify-items: center;
          align-content: start;
          padding: 84px 22px 22px;
          background: rgba(3, 39, 40, 0.58);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          animation: nayarupaFadeIn 180ms ease both;
        }

        .nayarupa-popup {
          position: relative;
          width: min(500px, 100%);
          overflow: hidden;
          padding: 30px 28px 24px;
          border: 1px solid rgba(215, 181, 109, 0.45);
          border-radius: 22px;
          background:
            radial-gradient(circle at 88% 12%, rgba(215,181,109,.16), transparent 28%),
            linear-gradient(145deg, #075f63 0%, #0D8182 68%, #096f72 100%);
          box-shadow: 0 28px 80px rgba(2, 38, 39, 0.34);
          color: #ffffff;
          animation: nayarupaPopIn 220ms ease both;
        }

        .nayarupa-popup::after {
          content: "";
          position: absolute;
          width: 210px;
          height: 210px;
          right: -95px;
          bottom: -105px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .nayarupa-popup-close {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 2;
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          padding: 0;
          border: 1px solid rgba(215,181,109,.72);
          border-radius: 50%;
          background: rgba(255,255,255,.14);
          color: #ffffff;
          font-size: 24px;
          font-weight: 800;
          line-height: 1;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(0,0,0,.16);
          transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
        }

        .nayarupa-popup-close:hover {
          transform: translateY(-1px);
          background: rgba(215,181,109,.22);
          border-color: #D7B56D;
        }

        .nayarupa-popup-kicker {
          margin-bottom: 10px;
          color: #D7B56D;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .nayarupa-popup h2 {
          margin: 0;
          color: #ffffff;
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
          font-size: clamp(38px, 6vw, 56px);
          font-weight: 400;
          line-height: .98;
          letter-spacing: -.025em;
        }

        .nayarupa-popup h2 span {
          display: block;
          margin-top: 8px;
          color: #D7B56D;
          font-size: .54em;
          font-style: italic;
          line-height: 1.08;
        }

        .nayarupa-popup-subtitle {
          margin: 14px 0 8px;
          color: #ffffff;
          font-size: 16px;
          font-weight: 800;
        }

        .nayarupa-popup-copy {
          max-width: 420px;
          margin: 0;
          color: rgba(255,255,255,.84);
          font-size: 13.5px;
          line-height: 1.58;
        }

        .nayarupa-popup-actions {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 20px;
          flex-wrap: wrap;
        }

        .nayarupa-popup-primary,
        .nayarupa-popup-secondary {
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 16px;
          border-radius: 999px;
          font: inherit;
          font-size: 13px;
          font-weight: 900;
          cursor: pointer;
          text-decoration: none;
        }

        .nayarupa-popup-primary {
          border: 1px solid #D7B56D;
          background: #D7B56D;
          color: #075f63;
        }

        .nayarupa-popup-secondary {
          border: 1px solid rgba(255,255,255,.34);
          background: transparent;
          color: #ffffff;
        }

        .nayarupa-popup-primary:hover {
          background: #ffffff;
          border-color: #ffffff;
        }

        .nayarupa-popup-secondary:hover {
          background: rgba(255,255,255,.1);
        }

        .nayarupa-popup-trigger {
          width: 100%;
          height: 4px;
          pointer-events: none;
        }

        @keyframes nayarupaFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes nayarupaPopIn {
          from {
            opacity: 0;
            transform: translateY(14px) scale(.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 600px) {
          .nayarupa-popup-backdrop {
            padding: 68px 14px 14px;
          }

          .nayarupa-popup {
            width: min(460px, 100%);
            padding: 26px 20px 22px;
            border-radius: 20px;
          }

          .nayarupa-popup h2 {
            font-size: 39px;
          }

          .nayarupa-popup h2 span {
            font-size: .5em;
          }

          .nayarupa-popup-copy {
            font-size: 13px;
          }

          .nayarupa-popup-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .nayarupa-popup-primary,
          .nayarupa-popup-secondary {
            width: 100%;
          }
        }


        /* =====================================================
           POPUP TEXT CENTER ALIGNMENT
        ===================================================== */
        .nayarupa-popup {
          text-align: center;
        }

        .nayarupa-popup-kicker,
        .nayarupa-popup h2,
        .nayarupa-popup h2 span,
        .nayarupa-popup-subtitle,
        .nayarupa-popup-copy {
          text-align: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }

        .nayarupa-popup-copy {
          max-width: 420px;
        }

        .nayarupa-popup-actions {
          justify-content: center !important;
        }

        .home-patient-support-float {
          position: fixed;
          right: max(22px, env(safe-area-inset-right));
          bottom: max(22px, env(safe-area-inset-bottom));
          z-index: 11000;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 19px;
          border: 0;
          border-radius: 999px;
          background: #075e54;
          color: #fff;
          box-shadow: 0 8px 24px rgba(7, 94, 84, .28);
          font: 700 14px Inter, sans-serif;
          text-decoration: none;
          transition: transform .2s ease, background .2s ease;
        }

        .home-patient-support-float:hover {
          background: #064c45;
          transform: translateY(-2px);
        }

        .home-patient-support-float:focus-visible {
          outline: 3px solid #a5d9bd;
          outline-offset: 3px;
        }

        @media (max-width: 540px) {
          .home-patient-support-float {
            right: 14px;
            bottom: max(14px, env(safe-area-inset-bottom));
            padding: 13px 16px;
            font-size: 13px;
          }
        }

      `}</style>

      <div className="home-hero-scroll-safe">
        <HeroSection />
      </div>

      <StableLazySection minHeight={520}>
        <QuickActionGrid />
      </StableLazySection>

      <div
        ref={quickActionEndRef}
        className="nayarupa-popup-trigger"
        aria-hidden="true"
      />

      <NayarupaAnnouncementPopup
        open={showNayarupaPopup}
        onClose={() => setShowNayarupaPopup(false)}
      />

      <StableLazySection minHeight={920}>
        <SpecialtiesSection />
      </StableLazySection>

      <StableLazySection minHeight={900}>
        <ConsultantCards />
      </StableLazySection>

      <StableLazySection minHeight={700}>
        <WhyChooseSection />
      </StableLazySection>


      <StableLazySection minHeight={720}>
        <PatientTestimonials />
      </StableLazySection>

      {/* Location map added near the bottom of the homepage */}
      <LocationMapSection />

      <StableLazySection minHeight={760}>
        <ContactFooter />
      </StableLazySection>

    </div>
  );
}
