import ServicePageLayout from "./ServicePageLayout";
import icuHero from "../../assets/images/Services/emergency-trauma-hero.jpg";
import icuImg from "../../assets/images/Services/emergency-trauma-hero.jpg";

const page = {
  title: "ICU and Critical Care",
  eyebrow: "Critical Care · ICU · HDU",
  slug: "icu-and-critical-care",
  heroImage: icuHero,
  featureImage: icuImg,
  summary:
    "Excelcare Hospital offers a 21-bedded ICU and HDU setup with advanced ventilators, isolation ICU, portable imaging support and 24/7 dialysis facility.",
  heroPoints: ["21 ICU/HDU beds", "Isolation ICU", "24/7 dialysis support"],
  introTitle:
    "Advanced critical care for patients who need continuous monitoring and specialist support.",
  introText:
    "The ICU and HDU facility is equipped to support seriously ill patients with advanced ventilators, point-of-care ultrasound, portable X-ray access and round-the-clock care coordination.",
  highlights: [
    "21-bedded ICU and HDU availability",
    "Isolation ICU support for selected cases",
    "Advanced ventilators for critical respiratory support",
    "Portable X-ray and point-of-care ultrasound access",
    "24/7 dialysis facility for critically ill patients",
  ],
  sections: [
    {
      label: "Critical Care Setup",
      title: "ICU and HDU beds with advanced monitoring support.",
      desc:
        "The critical care unit is structured to support high-dependency and intensive care patients with careful observation, treatment planning and continuous medical supervision.",
      points: [
        "ICU and HDU beds",
        "Isolation ICU",
        "Advanced ventilators",
        "Continuous monitoring",
      ],
    },
    {
      label: "Bedside Support",
      title: "Diagnostic and dialysis support available for critical patients.",
      desc:
        "Portable imaging, ultrasound support and dialysis availability help the care team make faster decisions without unnecessary patient movement.",
      points: [
        "Portable X-rays",
        "Point-of-care ultrasound",
        "24/7 dialysis",
        "Critical care coordination",
      ],
    },
  ],
  cta: "Plan critical care support with Excelcare’s experienced ICU team.",
};

export default function ICUCriticalCarePage() {
  return (
    <>
      <ServicePageLayout page={page} />

      <style>{`
        /* =====================================================
           ICU PAGE — FORCE LIGHT TEAL THEME FOR ALL SECTIONS
           ===================================================== */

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
              #E8F5F3 48%,
              rgba(13,129,130,0.12) 100%
            ) !important;
          color: #03383D !important;
        }

        /* remove dark background watermark effect */
        .excelcare-services-page .service-bg-watermark,
        .excelcare-services-page .section-dark .service-bg-watermark {
          opacity: 0.035 !important;
          filter: grayscale(1) saturate(0.2) !important;
        }

        /* dark-copy becomes light card */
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

        /* labels should not become white in light sections */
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

        /* point rows */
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

        /* more services cards */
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

        /* keep hero premium but less dark */
        .excelcare-services-page .service-hero {
          background: #0D8182 !important;
        }

        .excelcare-services-page .hero-bg-image img {
          opacity: 0.24 !important;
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

        /* final CTA should also be teal, not black/dark */
        .excelcare-services-page .final-service-cta {
          background: #0D8182 !important;
        }

        .excelcare-services-page .final-bg {
          opacity: 0.10 !important;
        }

        .excelcare-services-page .final-overlay {
          background:
            linear-gradient(
              135deg,
              rgba(13,129,130,0.96),
              rgba(13,129,130,0.88)
            ) !important;
        }

        @media (max-width: 760px) {
          .excelcare-services-page .dark-copy {
            padding: 24px !important;
            border-radius: 24px !important;
          }
        }
      `}</style>
    </>
  );
}