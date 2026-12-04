import { Outlet, Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import FloatingWhatsApp from "../components/layout/FloatingWhatsApp";
import {
  CalendarDays,
  Phone,
  Search,
  Siren,
} from "lucide-react";

export default function MainLayout() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />
      <FloatingWhatsApp />

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Sticky Mobile Action Bar */}
      <div className="mobile-action-bar">
        <div className="mobile-action-grid">
          <a
            href="tel:+918431291021"
            className="mobile-action-item mobile-action-call"
            aria-label="Call Excelcare Hospital at 8431291021"
          >
            <Phone size={17} aria-hidden="true" />
            <span className="mobile-action-label">Call</span>
          </a>

          <a
            href="tel:08049058810"
            className="mobile-action-item mobile-action-emergency"
            aria-label="Call Excelcare emergency at 08049058810"
          >
            <Siren size={17} aria-hidden="true" />
            <span className="mobile-action-label">Emergency</span>
          </a>

          <Link
            to="/doctors"
            className="mobile-action-item mobile-action-doctor"
            aria-label="Find a doctor"
          >
            <Search size={17} aria-hidden="true" />
            <span className="mobile-action-label">Find Doctor</span>
          </Link>

          <Link
            to="/book-appointment"
            className="mobile-action-item mobile-action-book"
            aria-label="Request an appointment"
          >
            <CalendarDays size={17} aria-hidden="true" />

            <span className="mobile-action-label mobile-action-book-label">
              Request an Appointment
            </span>
          </Link>
        </div>
      </div>

      <style>{`
        .mobile-action-bar,
        .mobile-action-bar * {
          box-sizing: border-box;
        }

        .mobile-action-bar {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 9999;
          display: none;
          padding-bottom: env(safe-area-inset-bottom, 0px);
          border-top: 1px solid rgba(13, 129, 130, 0.16);
          background: #ffffff;
          box-shadow:
            0 -10px 32px rgba(13, 129, 130, 0.12);
          font-family:
            "DM Sans",
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .mobile-action-grid {
          display: grid;
          grid-template-columns:
            minmax(56px, 0.78fr)
            minmax(72px, 1fr)
            minmax(74px, 1fr)
            minmax(112px, 1.42fr);
          width: 100%;
        }

        .mobile-action-item {
          min-width: 0;
          min-height: 62px;
          padding: 7px 4px 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          overflow: hidden;
          border-right: 1px solid rgba(13, 129, 130, 0.12);
          color: #0D8182;
          background: #ffffff;
          text-decoration: none;
          text-align: center;
          transition:
            background 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }

        .mobile-action-item:last-child {
          border-right: 0;
        }

        .mobile-action-item svg {
          flex: 0 0 auto;
        }

        .mobile-action-label {
          display: block;
          width: 100%;
          max-width: 100%;
          color: inherit;
          font-size: 9px;
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.01em;
          text-align: center;
          white-space: nowrap;
        }

        .mobile-action-book-label {
          max-width: 96px;
          margin: 0 auto;
          font-size: 8.2px;
          line-height: 1.08;
          white-space: normal;
          overflow-wrap: normal;
          word-break: normal;
          text-wrap: balance;
        }

        .mobile-action-item:active {
          transform: scale(0.97);
        }

        .mobile-action-item:focus-visible {
          outline: 2px solid #d7b56d;
          outline-offset: -3px;
        }

        .mobile-action-call {
          background: #eefafa;
          color: #0D8182;
        }

        .mobile-action-emergency {
          background: #0D8182;
          color: #ffffff;
        }

        .mobile-action-doctor {
          background: #ffffff;
          color: #0D8182;
        }

        .mobile-action-book {
          background: #0D8182;
          color: #ffffff;
          padding-inline: 6px;
        }

        @media (max-width: 768px) {
          .mobile-action-bar {
            display: block;
          }

          body {
            padding-bottom:
              calc(
                62px +
                env(safe-area-inset-bottom, 0px)
              );
          }
        }

        @media (max-width: 390px) {
          .mobile-action-grid {
            grid-template-columns:
              minmax(52px, 0.72fr)
              minmax(68px, 0.94fr)
              minmax(70px, 0.98fr)
              minmax(104px, 1.36fr);
          }

          .mobile-action-item {
            min-height: 60px;
            padding-inline: 3px;
          }

          .mobile-action-label {
            font-size: 8.5px;
          }

          .mobile-action-book-label {
            max-width: 88px;
            font-size: 7.7px;
            line-height: 1.06;
          }
        }

        @media (max-width: 350px) {
          .mobile-action-grid {
            grid-template-columns:
              minmax(48px, 0.68fr)
              minmax(64px, 0.9fr)
              minmax(66px, 0.94fr)
              minmax(96px, 1.32fr);
          }

          .mobile-action-item {
            min-height: 58px;
            gap: 3px;
          }

          .mobile-action-item svg {
            width: 16px;
            height: 16px;
          }

          .mobile-action-label {
            font-size: 7.9px;
          }

          .mobile-action-book-label {
            max-width: 82px;
            font-size: 7.1px;
            line-height: 1.04;
          }
        }

        @media (min-width: 769px) {
          .mobile-action-bar {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
