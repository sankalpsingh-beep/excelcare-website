import { Link } from "react-router-dom";
import {
  CalendarDays,
  Phone,
  Search,
  Siren,
} from "lucide-react";

const actions = [
  {
    id: "call",
    label: "Call",
    icon: Phone,
    href: "tel:08049058810",
    type: "anchor",
  },
  {
    id: "emergency",
    label: "Emergency",
    icon: Siren,
    href: "tel:08049058810",
    type: "anchor",
    highlighted: true,
  },
  {
    id: "doctor",
    label: "Find Doctor",
    icon: Search,
    to: "/doctors",
    type: "link",
  },
  {
    id: "appointment",
    label: "Request an Appointment",
    icon: CalendarDays,
    to: "/book-appointment",
    type: "link",
    highlighted: true,
    appointment: true,
  },
];

export default function MobileBottomNav() {
  return (
    <>
      <nav
        className="mobile-bottom-nav"
        aria-label="Mobile quick actions"
      >
        {actions.map((action) => {
          const Icon = action.icon;

          const content = (
            <>
              <Icon
                className="mobile-bottom-nav-icon"
                size={19}
                strokeWidth={1.9}
                aria-hidden="true"
              />

              <span
                className={`mobile-bottom-nav-label${
                  action.appointment ? " appointment-label" : ""
                }`}
              >
                {action.label}
              </span>
            </>
          );

          const className = `mobile-bottom-nav-item${
            action.highlighted ? " highlighted" : ""
          }${action.appointment ? " appointment-item" : ""}`;

          if (action.type === "anchor") {
            return (
              <a
                key={action.id}
                href={action.href}
                className={className}
                aria-label={action.label}
              >
                {content}
              </a>
            );
          }

          return (
            <Link
              key={action.id}
              to={action.to}
              className={className}
              aria-label={action.label}
            >
              {content}
            </Link>
          );
        })}
      </nav>

      <style>{`
        .mobile-bottom-nav,
        .mobile-bottom-nav * {
          box-sizing: border-box;
        }

        .mobile-bottom-nav {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 9998;
          display: none;
          width: 100%;
          min-height: 64px;
          padding-bottom: env(safe-area-inset-bottom, 0px);
          border-top: 1px solid rgba(13, 129, 130, 0.16);
          background: #ffffff;
          box-shadow:
            0 -8px 28px rgba(3, 56, 61, 0.12);
          font-family:
            "DM Sans",
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .mobile-bottom-nav-item {
          min-width: 0;
          min-height: 64px;
          padding: 7px 5px 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          border-right: 1px solid rgba(13, 129, 130, 0.12);
          background: #ffffff;
          color: #0D8182;
          text-decoration: none;
          text-align: center;
          overflow: hidden;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }

        .mobile-bottom-nav-item:last-child {
          border-right: 0;
        }

        .mobile-bottom-nav-item.highlighted {
          background: #0D8182;
          color: #ffffff;
        }

        .mobile-bottom-nav-item.appointment-item {
          padding-left: 4px;
          padding-right: 4px;
        }

        .mobile-bottom-nav-icon {
          flex: 0 0 auto;
        }

        .mobile-bottom-nav-label {
          display: block;
          width: 100%;
          max-width: 100%;
          color: inherit;
          font-size: 9.5px;
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.01em;
          text-align: center;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .mobile-bottom-nav-label.appointment-label {
          max-width: 88px;
          margin: 0 auto;
          font-size: 8.5px;
          line-height: 1.08;
          white-space: normal;
          overflow: visible;
          text-overflow: clip;
          overflow-wrap: anywhere;
        }

        .mobile-bottom-nav-item:focus-visible {
          outline: 2px solid #d7b56d;
          outline-offset: -3px;
        }

        @media (max-width: 900px) {
          .mobile-bottom-nav {
            display: grid;
            grid-template-columns:
              minmax(62px, 0.82fr)
              minmax(76px, 1fr)
              minmax(76px, 1fr)
              minmax(100px, 1.32fr);
          }

          body {
            padding-bottom:
              calc(
                64px +
                env(safe-area-inset-bottom, 0px)
              );
          }
        }

        @media (max-width: 390px) {
          .mobile-bottom-nav {
            grid-template-columns:
              minmax(55px, 0.78fr)
              minmax(69px, 0.95fr)
              minmax(70px, 0.98fr)
              minmax(96px, 1.3fr);
          }

          .mobile-bottom-nav-label {
            font-size: 8.8px;
          }

          .mobile-bottom-nav-label.appointment-label {
            max-width: 82px;
            font-size: 7.8px;
            line-height: 1.06;
          }

          .mobile-bottom-nav-icon {
            width: 17px;
            height: 17px;
          }
        }

        @media (max-width: 340px) {
          .mobile-bottom-nav {
            grid-template-columns:
              minmax(50px, 0.74fr)
              minmax(64px, 0.92fr)
              minmax(66px, 0.94fr)
              minmax(90px, 1.25fr);
          }

          .mobile-bottom-nav-item {
            padding-left: 3px;
            padding-right: 3px;
          }

          .mobile-bottom-nav-label {
            font-size: 8px;
          }

          .mobile-bottom-nav-label.appointment-label {
            max-width: 76px;
            font-size: 7.2px;
          }
        }

        @media (min-width: 901px) {
          .mobile-bottom-nav {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
