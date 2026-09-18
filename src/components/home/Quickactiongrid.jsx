import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarCheck2,
  Stethoscope,
  HeartPulse,
  HousePlus,
  Ambulance,
  ArrowRight,
} from "lucide-react";

const actions = [
{
  id: "specialist",
  icon: Stethoscope,
  title: <>Find a<br />Specialist</>,
  description: "Browse doctors by specialty and expertise",
  href: "/doctors",
},
  {
    id: "emergency",
    icon: Ambulance,
    title: "Emergency & Ambulance",
    description: "Immediate assistance whenever you need",
    tel: "tel:08049058810",
    emergency: true,
  },
  {
    id: "homecare",
    icon: HousePlus,
    title: "Book Home Care Services",
    description: "Trusted care extended to your home",
    href: "/services/homecare-services",
  },
  {
    id: "health-packages",
    icon: HeartPulse,
    title: "Health Check Packages",
    description: "Preventive health packages for routine and comprehensive screening",
    href: "/health-packages",
  },
];

export default function QuickActionGrid() {
  const navigate = useNavigate();
  const [pressedCard, setPressedCard] = useState(null);

  const handleAction = (action) => {
    setPressedCard(action.id);

    window.setTimeout(() => {
      setPressedCard(null);
    }, 160);

    if (action.tel) {
      window.location.href = action.tel;
      return;
    }

    if (action.href) {
      navigate(action.href);
    }
  };

  return (
    <>
      <style>{`
        .quick-help-section,
        .quick-help-section * {
          box-sizing: border-box;
        }

        .quick-help-section {
          position: relative;
          isolation: isolate;
          width: min(1180px, calc(100% - 40px));
          margin: 72px auto;
          padding: 28px;
          overflow: hidden;
          border: 1px solid rgba(13, 129, 130, 0.18);
          border-radius: 34px;
          background: #0D8182;
          box-shadow: 0 28px 70px rgba(13, 129, 130, 0.18);
          font-family: "DM Sans", Inter, Arial, sans-serif;
          overflow-anchor: none;
          contain: layout paint;
        }

        .quick-help-section::before {
          content: none;
        }

        .quick-help-section::after {
          content: none;
        }

        .quick-help-container {
          position: relative;
          z-index: 2;
          width: 100%;
          margin: 0 auto;
          padding: 30px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 26px;
          background: rgba(0, 0, 0, 0.08);
          box-shadow: 0 20px 48px rgba(0, 0, 0, 0.14);
        }

        .quick-help-header {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 22px;
        }

        .quick-help-kicker {
          margin: 0 0 7px;
          color: #d7b56d;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .quick-help-title {
          margin: 0;
          color: #ffffff;
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif;
          font-size: clamp(28px, 3vw, 38px);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.025em;
        }

        .quick-help-header-copy {
          max-width: 390px;
          margin: 0;
          color: rgba(255, 255, 255, 0.92);
          font-size: 12px;
          line-height: 1.7;
        }

        .quick-help-book {
          position: relative;
          z-index: 2;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 22px;
          width: 100%;
          min-height: 94px;
          margin-bottom: 12px;
          padding: 20px 26px;
          border: 1px solid rgba(215, 181, 109, 0.62);
          border-radius: 18px;
          background: #0D8182;
          box-shadow: 0 17px 38px rgba(0, 0, 0, 0.16);
          color: #ffffff;
          cursor: pointer;
          text-align: left;
          transition:
            transform 220ms ease,
            box-shadow 220ms ease,
            border-color 220ms ease;
        }

        .quick-help-book::before {
          content: none;
        }

        .quick-help-book:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.34);
          box-shadow:
            0 25px 50px rgba(13, 129, 130, 0.3),
            0 0 30px rgba(13, 129, 130, 0.16);
        }

        .quick-help-book-left {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .quick-help-book-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          border: 1px solid rgba(215, 181, 109, 0.34);
          border-radius: 14px;
          background: rgba(215, 181, 109, 0.12);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            0 8px 18px rgba(0, 0, 0, 0.08);
          color: #d7b56d;
        }

        .quick-help-book-icon svg {
          width: 23px;
          height: 23px;
          stroke-width: 1.55;
        }

        .quick-help-book-text span {
          display: block;
          margin-bottom: 4px;
          color: #d7b56d;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .quick-help-book-text h3 {
          margin: 0 0 3px;
          color: #ffffff;
          font-size: 16px;
          font-weight: 800;
        }

        .quick-help-book-text p {
          margin: 0;
          color: rgba(255, 255, 255, 0.92);
          font-size: 10px;
          line-height: 1.5;
        }

        .quick-help-book-arrow {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.06);
          color: #ffffff;
          transition:
            transform 220ms ease,
            background 220ms ease;
        }

        .quick-help-book:hover .quick-help-book-arrow {
          transform: translateX(4px);
          background: rgba(255, 255, 255, 0.12);
        }

        .quick-help-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }

        .quick-help-card {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          gap: 15px;
          min-height: 112px;
          padding: 18px 16px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 17px;
          background: #ffffff;
          box-shadow:
            0 14px 30px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.88);
          cursor: pointer;
          text-align: left;
          transition:
            transform 220ms ease,
            border-color 220ms ease,
            box-shadow 220ms ease,
            background 220ms ease;
        }

        .quick-help-card::before {
          content: "";
          position: absolute;
          inset: 0 auto 0 0;
          width: 4px;
          background: linear-gradient(180deg, #0D8182, #d7b56d);
          opacity: 0;
          transition: opacity 220ms ease;
        }

        .quick-help-card:hover::before {
          opacity: 1;
        }

        .quick-help-card:hover {
          transform: translateY(-4px);
          border-color: rgba(13, 129, 130, 0.22);
          background:
            linear-gradient(
              145deg,
              #ffffff,
              rgba(244, 250, 249, 0.98)
            );
          box-shadow:
            0 20px 38px rgba(0, 0, 0, 0.16),
            0 0 24px rgba(13, 129, 130, 0.11),
            inset 0 1px 0 rgba(255, 255, 255, 0.95);
        }

        .quick-help-card.pressed {
          transform: scale(0.98);
        }

        .quick-help-card-icon {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          border: 1px solid rgba(13, 129, 130, 0.15);
          border-radius: 14px;
          background: rgba(13, 129, 130, 0.1);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.85),
            0 6px 14px rgba(13, 129, 130, 0.06);
          color: #0D8182;
          transition:
            transform 220ms ease,
            background 220ms ease,
            border-color 220ms ease;
        }

        .quick-help-card-icon svg {
          width: 22px;
          height: 22px;
          stroke-width: 1.55;
        }

        .quick-help-card:hover .quick-help-card-icon {
          transform: scale(1.04);
          border-color: rgba(13, 129, 130, 0.24);
          background:
            linear-gradient(
              145deg,
              rgba(13, 129, 130, 0.12),
              rgba(255, 255, 255, 0.94)
            );
        }

        .quick-help-card.emergency .quick-help-card-icon {
          color: #0D8182;
          border-color: rgba(215, 181, 109, 0.28);
          background: rgba(215, 181, 109, 0.16);
        }

        .quick-help-card-content {
          position: relative;
          z-index: 2;
          min-width: 0;
          flex: 1;
        }

        .quick-help-card-title {
          margin: 0 0 4px;
          color: #063f40;
          font-size: 13px;
          font-weight: 800;
          line-height: 1.3;
        }

        .quick-help-card-description {
          margin: 0;
          color: #4A6B67;
          font-size: 9.5px;
          line-height: 1.5;
        }

        .quick-help-card-arrow {
          position: relative;
          z-index: 2;
          display: inline-flex;
          color: #0D8182;
          opacity: 0.78;
          transition: transform 220ms ease, opacity 220ms ease;
        }

        .quick-help-card-arrow svg {
          width: 16px;
          height: 16px;
          stroke-width: 1.7;
        }

        .quick-help-card:hover .quick-help-card-arrow {
          transform: translateX(4px);
          opacity: 1;
        }

        .quick-help-trust {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-top: 19px;
          color: rgba(255, 255, 255, 0.88);
          font-size: 8.5px;
        }

        .quick-help-trust span {
          display: inline-flex;
          align-items: center;
          gap: 18px;
        }

        .quick-help-trust span:not(:last-child)::after {
          content: "";
          width: 1px;
          height: 12px;
          background: rgba(255, 255, 255, 0.28);
        }

        @media (max-width: 900px) {
          .quick-help-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .quick-help-section {
            width: min(100% - 24px, 1180px);
            margin: 42px auto;
            padding: 14px;
            border-radius: 26px;
          }

          .quick-help-container {
            padding: 22px 16px;
            border-radius: 20px;
          }

          .quick-help-header {
            align-items: flex-start;
            flex-direction: column;
            gap: 9px;
          }

          .quick-help-title {
            font-size: 31px;
          }

          .quick-help-header-copy {
            max-width: 520px;
          }

          .quick-help-book {
            min-height: 88px;
            padding: 18px 20px;
          }

          .quick-help-grid {
            gap: 10px;
          }
        }

        @media (max-width: 520px) {
          .quick-help-header-copy {
            display: none;
          }

          .quick-help-book-left {
            gap: 12px;
          }

          .quick-help-book-icon {
            width: 43px;
            height: 43px;
            flex-basis: 43px;
          }

          .quick-help-book-icon svg {
            width: 21px;
            height: 21px;
          }

          .quick-help-book-text p {
            display: none;
          }

          .quick-help-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .quick-help-card {
            flex-direction: column;
            justify-content: center;
            gap: 10px;
            min-height: 115px;
            padding: 15px 10px;
            text-align: center;
          }

          .quick-help-card::before {
            width: 100%;
            height: 3px;
            inset: 0 0 auto 0;
          }

          .quick-help-card-icon {
            width: 42px;
            height: 42px;
            flex-basis: 42px;
          }

          .quick-help-card-icon svg {
            width: 20px;
            height: 20px;
          }

          .quick-help-card-description,
          .quick-help-card-arrow {
            display: none;
          }

          .quick-help-card-title {
            font-size: 10px;
          }

          .quick-help-trust {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .quick-help-section::before,
          .quick-help-section::after,
          .quick-help-book,
          .quick-help-card,
          .quick-help-book-arrow,
          .quick-help-card-arrow {
            animation: none;
            transition: none;
          }
        }

        /* =====================================================
           FINAL TEXT SIZE IMPROVEMENT
           Better readability across desktop, tablet and mobile.
        ===================================================== */

        .quick-help-kicker {
          font-size: 12px !important;
          line-height: 1.3 !important;
        }

        .quick-help-title {
          font-size: clamp(36px, 3.4vw, 46px) !important;
          line-height: 1.06 !important;
        }

        .quick-help-header-copy {
          font-size: 15px !important;
          line-height: 1.65 !important;
        }

        .quick-help-book-text span {
          font-size: 11px !important;
        }

        .quick-help-book-text h3 {
          font-size: 20px !important;
          line-height: 1.25 !important;
        }

        .quick-help-book-text p {
          font-size: 13px !important;
          line-height: 1.55 !important;
        }

        .quick-help-card-title {
          font-size: 16px !important;
          line-height: 1.3 !important;
        }

        .quick-help-card-description {
          font-size: 12.5px !important;
          line-height: 1.5 !important;
        }

        .quick-help-trust {
          font-size: 11px !important;
        }

        @media (max-width: 700px) {
          .quick-help-title {
            font-size: 34px !important;
          }

          .quick-help-header-copy {
            font-size: 14px !important;
          }

          .quick-help-card-title {
            font-size: 15px !important;
          }

          .quick-help-card-description {
            font-size: 12px !important;
          }
        }

        @media (max-width: 520px) {
          .quick-help-kicker {
            font-size: 11px !important;
          }

          .quick-help-title {
            font-size: 32px !important;
          }

          .quick-help-book-text h3 {
            font-size: 18px !important;
          }

          .quick-help-card-title {
            font-size: 14px !important;
          }
        }


        /* =====================================================
           APPOINTMENT CTA CLEANUP
           Remove label clutter and make arrow clearly visible.
        ===================================================== */
        .quick-help-book-arrow {
          width: 46px !important;
          height: 46px !important;
          flex: 0 0 46px !important;
          border: 2px solid rgba(255,255,255,.95) !important;
          border-radius: 50% !important;
          background: #ffffff !important;
          color: #0D8182 !important;
          box-shadow: 0 8px 18px rgba(0,0,0,.16) !important;
        }

        .quick-help-book-arrow svg {
          width: 22px !important;
          height: 22px !important;
          stroke-width: 2.4 !important;
        }

        .quick-help-book:hover .quick-help-book-arrow {
          background: #D7B56D !important;
          color: #0D8182 !important;
          border-color: #D7B56D !important;
          transform: translateX(4px) scale(1.04) !important;
        }

        .quick-help-book-text h3 {
          margin-bottom: 5px !important;
        }

        @media (max-width: 520px) {
          .quick-help-book-arrow {
            width: 42px !important;
            height: 42px !important;
            flex-basis: 42px !important;
          }

          .quick-help-book-arrow svg {
            width: 20px !important;
            height: 20px !important;
          }
        }


        /* =====================================================
           APPOINTMENT CTA — STRONGER VISUAL SEPARATION
           Keeps the section teal, but makes the appointment block
           a premium light card with teal + gold accents.
        ===================================================== */
        .quick-help-book {
          border: 1px solid rgba(215, 181, 109, 0.72) !important;
          background:
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.98) 0%,
              rgba(250, 248, 241, 0.98) 100%
            ) !important;
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
          color: #0D8182 !important;
        }

        .quick-help-book:hover {
          transform: translateY(-4px) !important;
          border-color: #D7B56D !important;
          box-shadow:
            0 24px 46px rgba(0, 0, 0, 0.18),
            0 0 0 1px rgba(215, 181, 109, 0.18) !important;
        }

        .quick-help-book-icon {
          border: 1px solid rgba(13, 129, 130, 0.18) !important;
          background: rgba(13, 129, 130, 0.08) !important;
          color: #0D8182 !important;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            0 8px 18px rgba(13, 129, 130, 0.08) !important;
        }

        .quick-help-book-text h3 {
          color: #063f40 !important;
        }

        .quick-help-book-text p {
          color: #4A6B67 !important;
        }

        .quick-help-book-arrow {
          border: 2px solid #0D8182 !important;
          background: #0D8182 !important;
          color: #ffffff !important;
          box-shadow: 0 8px 18px rgba(13, 129, 130, 0.20) !important;
        }

        .quick-help-book:hover .quick-help-book-arrow {
          background: #D7B56D !important;
          color: #0D8182 !important;
          border-color: #D7B56D !important;
          transform: translateX(4px) scale(1.04) !important;
        }


        /* =====================================================
           APPOINTMENT TITLE SIZE — MATCH OTHER CARD TITLES
        ===================================================== */
        .quick-help-book-text h3 {
          font-size: 16px !important;
          line-height: 1.3 !important;
        }

        @media (max-width: 700px) {
          .quick-help-book-text h3 {
            font-size: 15px !important;
          }
        }

        @media (max-width: 520px) {
          .quick-help-book-text h3 {
            font-size: 14px !important;
          }
        }

        /* =====================================================
           WHITE SECTION + TEAL ACTION BUTTONS
        ===================================================== */
        .quick-help-section {
          background: #ffffff !important;
          border-color: rgba(13, 129, 130, 0.2) !important;
          box-shadow: 0 24px 60px rgba(13, 129, 130, 0.12) !important;
        }

        .quick-help-container {
          background: #ffffff !important;
          border-color: rgba(13, 129, 130, 0.14) !important;
          box-shadow: none !important;
        }

        .quick-help-kicker,
        .quick-help-title {
          color: #0D8182 !important;
        }

        .quick-help-header-copy,
        .quick-help-trust,
        .quick-help-trust span {
          color: #4A6B67 !important;
        }

        .quick-help-book,
        .quick-help-card {
          border: 1px solid #0D8182 !important;
          background: #0D8182 !important;
          color: #ffffff !important;
          box-shadow: 0 12px 26px rgba(13, 129, 130, 0.18) !important;
        }

        .quick-help-book:hover,
        .quick-help-card:hover {
          border-color: #086D6E !important;
          background: #086D6E !important;
          box-shadow: 0 18px 34px rgba(13, 129, 130, 0.26) !important;
        }

        .quick-help-book-icon,
        .quick-help-card-icon {
          border-color: rgba(255, 255, 255, 0.34) !important;
          background: rgba(255, 255, 255, 0.12) !important;
          color: #ffffff !important;
        }

        .quick-help-book-text span {
          color: #D7B56D !important;
        }

        .quick-help-book-text h3,
        .quick-help-book-text p,
        .quick-help-card-title,
        .quick-help-card-description {
          color: #ffffff !important;
        }

        .quick-help-book-arrow {
          border-color: #ffffff !important;
          background: #ffffff !important;
          color: #0D8182 !important;
        }

        /* Stronger button affordance requested by client */
        .quick-help-book,
        .quick-help-card {
          position: relative !important;
          border: 1px solid rgba(255,255,255,.3) !important;
          border-bottom: 4px solid #086D6E !important;
          box-shadow:
            0 10px 0 rgba(6,96,104,.12),
            0 16px 30px rgba(3,56,61,.22),
            inset 0 1px 0 rgba(255,255,255,.22) !important;
          transform: translateY(0);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            background .2s ease !important;
        }

        .quick-help-book:hover,
        .quick-help-card:hover {
          transform: translateY(-3px) !important;
          box-shadow:
            0 12px 0 rgba(6,96,104,.1),
            0 22px 38px rgba(3,56,61,.28),
            inset 0 1px 0 rgba(255,255,255,.25) !important;
        }

        .quick-help-book:active,
        .quick-help-card:active,
        .quick-help-card.pressed {
          transform: translateY(2px) !important;
          border-bottom-width: 2px !important;
          box-shadow:
            0 5px 12px rgba(3,56,61,.2),
            inset 0 2px 5px rgba(3,56,61,.12) !important;
        }

        .quick-help-book:focus-visible,
        .quick-help-card:focus-visible {
          outline: 3px solid rgba(215,181,109,.95) !important;
          outline-offset: 4px !important;
        }

        .quick-help-card-arrow {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 34px !important;
          height: 34px !important;
          flex: 0 0 34px !important;
          border: 1px solid rgba(255,255,255,.85) !important;
          border-radius: 50% !important;
          background: #ffffff !important;
          color: #0D8182 !important;
          box-shadow: 0 6px 14px rgba(3,56,61,.2) !important;
        }

        .quick-help-card-arrow svg {
          width: 17px !important;
          height: 17px !important;
          stroke-width: 2.3 !important;
        }

        @media (max-width: 700px) {
          .quick-help-book,
          .quick-help-card {
            border-bottom-width: 3px !important;
            box-shadow:
              0 7px 0 rgba(6,96,104,.1),
              0 13px 24px rgba(3,56,61,.2),
              inset 0 1px 0 rgba(255,255,255,.2) !important;
          }

          .quick-help-card-arrow {
            display: inline-flex !important;
            width: 32px !important;
            height: 32px !important;
            flex-basis: 32px !important;
          }
        }

        /* FINAL POLISH: SAME DESIGN, SLIGHTLY SMALLER + GLOSSY */
        .quick-help-section {
          margin: 52px auto !important;
          padding: 22px !important;
          border-radius: 30px !important;
        }

        .quick-help-container {
          padding: 24px !important;
          border-radius: 23px !important;
        }

        .quick-help-header {
          margin-bottom: 17px !important;
        }

        .quick-help-book {
          min-height: 76px !important;
          margin-bottom: 9px !important;
          padding: 14px 20px !important;
        }

        .quick-help-grid {
          gap: 9px !important;
        }

        .quick-help-card {
          min-height: 92px !important;
          padding: 14px 13px !important;
        }

        .quick-help-book,
        .quick-help-card {
          isolation: isolate !important;
          overflow: hidden !important;
          border-top-color: rgba(255,255,255,.72) !important;
          background:
            linear-gradient(180deg,
              #55c3c2 0%,
              #1c9d9e 15%,
              #0d8182 51%,
              #087273 78%,
              #066566 100%) !important;
          box-shadow:
            0 7px 0 rgba(5,91,92,.92),
            0 14px 25px rgba(3,56,61,.23),
            inset 0 2px 1px rgba(255,255,255,.68),
            inset 0 -7px 11px rgba(3,57,60,.18) !important;
        }

        .quick-help-book::before,
        .quick-help-card::before {
          content: "" !important;
          position: absolute !important;
          z-index: 0 !important;
          inset: 3px 8px auto !important;
          width: auto !important;
          height: 38% !important;
          border-radius: 999px 999px 46% 46% !important;
          background: linear-gradient(180deg,
            rgba(255,255,255,.58),
            rgba(255,255,255,.16) 65%,
            transparent) !important;
          opacity: 1 !important;
          pointer-events: none !important;
        }

        .quick-help-book::after,
        .quick-help-card::after {
          content: "";
          position: absolute;
          z-index: 1;
          top: -75%;
          left: -60%;
          width: 38%;
          height: 250%;
          border-radius: 999px;
          background: linear-gradient(90deg,
            transparent,
            rgba(255,255,255,.42),
            transparent);
          pointer-events: none;
          transform: rotate(18deg);
          transition: left .65s ease;
        }

        .quick-help-book > *,
        .quick-help-card > * {
          position: relative;
          z-index: 2;
        }

        .quick-help-book:hover::after,
        .quick-help-card:hover::after {
          left: 125%;
        }

        .quick-help-book:hover,
        .quick-help-card:hover {
          background:
            linear-gradient(180deg,
              #6dd2d0 0%,
              #29acad 16%,
              #108c8d 52%,
              #087172 80%,
              #055f60 100%) !important;
          transform: translateY(-4px) !important;
          box-shadow:
            0 9px 0 rgba(5,86,87,.9),
            0 20px 32px rgba(3,56,61,.28),
            inset 0 2px 1px rgba(255,255,255,.76),
            inset 0 -8px 12px rgba(3,57,60,.2) !important;
        }

        @media (max-width: 700px) {
          .quick-help-section {
            width: calc(100% - 18px) !important;
            margin: 26px auto !important;
            padding: 9px !important;
            border-radius: 23px !important;
          }

          .quick-help-container {
            padding: 14px 12px !important;
            border-radius: 18px !important;
          }

          .quick-help-header {
            margin-bottom: 11px !important;
          }

          .quick-help-book {
            min-height: 68px !important;
            padding: 11px 13px !important;
          }

          .quick-help-grid {
            gap: 8px !important;
          }

          .quick-help-card {
            min-height: 98px !important;
            padding: 11px 8px !important;
          }

          .quick-help-card-icon {
            width: 38px !important;
            height: 38px !important;
            flex-basis: 38px !important;
          }

          .quick-help-card-arrow {
            width: 29px !important;
            height: 29px !important;
            flex-basis: 29px !important;
          }
        }

        @media (hover: none) {
          .quick-help-book::after,
          .quick-help-card::after {
            display: none;
          }
        }

        /* REFINED GLOSS: BOX SURFACE ONLY — NO DOME OR SWEEP */
        .quick-help-book::before,
        .quick-help-card::before,
        .quick-help-book::after,
        .quick-help-card::after {
          display: none !important;
          content: none !important;
        }

        .quick-help-book,
        .quick-help-card {
          background: linear-gradient(
            180deg,
            #22a3a4 0%,
            #138f90 35%,
            #0d8182 62%,
            #087475 100%
          ) !important;
          border: 1px solid rgba(5, 105, 107, .72) !important;
          border-top-color: rgba(255, 255, 255, .38) !important;
          border-bottom: 3px solid #066768 !important;
          box-shadow:
            0 8px 15px rgba(5, 82, 84, .2),
            inset 0 1px 0 rgba(255, 255, 255, .28),
            inset 0 -3px 5px rgba(4, 87, 89, .14) !important;
        }

        .quick-help-book:hover,
        .quick-help-card:hover {
          background: linear-gradient(
            180deg,
            #2badae 0%,
            #179798 38%,
            #0d8384 65%,
            #087172 100%
          ) !important;
          transform: translateY(-3px) !important;
          box-shadow:
            0 12px 21px rgba(5, 82, 84, .25),
            inset 0 1px 0 rgba(255, 255, 255, .34),
            inset 0 -3px 5px rgba(4, 87, 89, .16) !important;
        }

        /* FINAL APPROVED MOBILE LAYOUT — MATCH REFERENCE */
        @media (max-width: 520px) {
          .quick-help-section {
            width: calc(100% - 20px) !important;
            margin: 18px auto !important;
            padding: 8px !important;
            border: 1px solid rgba(13, 129, 130, .18) !important;
            border-radius: 22px !important;
            background: #f8fbfb !important;
            box-shadow: 0 12px 28px rgba(13, 129, 130, .1) !important;
          }

          .quick-help-container {
            padding: 16px 12px 14px !important;
            border: 1px solid rgba(13, 129, 130, .18) !important;
            border-radius: 18px !important;
            background: #ffffff !important;
          }

          .quick-help-header {
            display: block !important;
            margin-bottom: 11px !important;
          }

          .quick-help-kicker {
            margin: 0 0 6px !important;
            font-size: 10px !important;
            letter-spacing: .16em !important;
          }

          .quick-help-title {
            max-width: 100% !important;
            font-size: 29px !important;
            line-height: 1.03 !important;
          }

          .quick-help-header-copy,
          .quick-help-book-text p,
          .quick-help-card-description,
          .quick-help-trust {
            display: none !important;
          }

          .quick-help-book {
            min-height: 62px !important;
            margin-bottom: 9px !important;
            padding: 9px 12px !important;
            border-radius: 16px !important;
          }

          .quick-help-book-left {
            gap: 11px !important;
          }

          .quick-help-book-icon {
            width: 40px !important;
            height: 40px !important;
            flex-basis: 40px !important;
            border-radius: 12px !important;
          }

          .quick-help-book-text h3 {
            margin: 0 !important;
            font-size: 14px !important;
            line-height: 1.2 !important;
          }

          .quick-help-book-arrow {
            width: 40px !important;
            height: 40px !important;
            flex-basis: 40px !important;
          }

          .quick-help-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 8px !important;
          }

          .quick-help-card {
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            gap: 9px !important;
            min-height: 143px !important;
            padding: 10px 8px !important;
            border-radius: 15px !important;
            text-align: center !important;
          }

          .quick-help-card-icon {
            width: 38px !important;
            height: 38px !important;
            flex-basis: 38px !important;
            border-radius: 12px !important;
          }

          .quick-help-card-icon svg {
            width: 20px !important;
            height: 20px !important;
          }

          .quick-help-card-content {
            display: flex !important;
            min-height: 38px !important;
            align-items: center !important;
            justify-content: center !important;
          }

          .quick-help-card-title {
            margin: 0 !important;
            font-size: 14px !important;
            line-height: 1.22 !important;
          }

          .quick-help-card-arrow {
            display: inline-flex !important;
            width: 28px !important;
            height: 28px !important;
            flex-basis: 28px !important;
            margin: 0 auto !important;
          }
        }

      `}</style>

      <section className="quick-help-section">
        <div className="quick-help-container">
          <div className="quick-help-header">
            <div>
              <p className="quick-help-kicker">Patient Support</p>

              <h2 className="quick-help-title">
                How Can We Care for You Today?
              </h2>
            </div>

            <p className="quick-help-header-copy">
              Choose the care support you need and our team will guide you with
              the next step.
            </p>
          </div>

          <button
            type="button"
            className="quick-help-book"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => navigate("/book-appointment")}
          >
            <div className="quick-help-book-left">
              <span className="quick-help-book-icon" aria-hidden="true">
                <CalendarCheck2 />
              </span>

              <div className="quick-help-book-text">
                <h3>Request an Appointment</h3>

                <p>
                  Share your details and our team will help confirm your visit.
                </p>
              </div>
            </div>

            <span className="quick-help-book-arrow" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={1.8} />
            </span>
          </button>

          <div className="quick-help-grid">
            {actions.map((action) => {
              const ActionIcon = action.icon;

              return (
                <button
                  key={action.id}
                  type="button"
                  className={`quick-help-card${
                    action.emergency ? " emergency" : ""
                  }${pressedCard === action.id ? " pressed" : ""}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleAction(action)}
                >
                  <span className="quick-help-card-icon" aria-hidden="true">
                    <ActionIcon />
                  </span>

                  <div className="quick-help-card-content">
                    <h3 className="quick-help-card-title">{action.title}</h3>

                    <p className="quick-help-card-description">
                      {action.description}
                    </p>
                  </div>

                  <span className="quick-help-card-arrow" aria-hidden="true">
                    <ArrowRight />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="quick-help-trust">
            <span>Request appointment</span>
            <span>Find specialists</span>
            <span>Emergency support 24/7</span>
          </div>
        </div>
      </section>
    </>
  );
}
