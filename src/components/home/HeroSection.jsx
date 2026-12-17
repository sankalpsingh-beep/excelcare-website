import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react";

const hero1 = "/images/home/EC-32.jpg";
const hero2 = "/images/home/EC-94.jpg";
const heroEECP = "/images/home/EECP.jpg";
const hero3 = "/images/home/D.jpg";
const hero4 = "/images/home/dialysis.jpg";

const BRAND_TEAL = "#0D8182";
const DARK_TEAL = "#0D8182";
const BRAND_GOLD = "#d7b56d";

const slides = [
{
    image: hero1,
    headline: "Expert Care,",
    headlineLine2: "Every Step.",
    sub: "Multi-specialty hospital built by physicians trained in the USA & UK.",
    cta: "Request an Appointment",
    link: "/book-appointment",
    imagePosition: "center center",
  },
  {
    image: hero2,
    headline: "Critical Support,",
    headlineLine2: "Round the Clock.",
    sub: "24/7 emergency, ICU and trauma support when every minute matters.",
    cta: "Emergency Services",
    link: "/services/emergency-and-trauma",
    imagePosition: "center center",
  },
{
  image: heroEECP,
  headline: "Natural Bypass Treatment,",
  headlineLine2: "EECP Therapy",
  sub: "A non-invasive heart therapy for patients with angina and weakened heart function.",
  cta: "Explore EECP Therapy",
  link: "/specialities/eecp",
  imagePosition: "center center",
},
  {
    image: hero3,
    headline: "Specialist Doctors,",
    headlineLine2: "Here for You.",
    sub: "Consult experienced doctors across surgical and medical specialties.",
    cta: "Find a Doctor",
    link: "/doctors",
    imagePosition: "center center",
  },
  {
    image: hero4,
    headline: "Advanced Dialysis,",
    headlineLine2: "Compassionate Care.",
    sub: "10-bedded dialysis unit with 24/7 ICU dialysis support and double RO filtration.",
    cta: "Explore Dialysis Care",
    link: "/services/dialysis-unit",
    imagePosition: "center center",
  },
];

function CountUp({
  target,
  suffix = "",
  duration = 900,
  format = "default",
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    let frameId = 0;
    let observer;

    const startAnimation = () => {
      if (started.current) return;
      started.current = true;

      const startTime = performance.now();

      const animate = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCount(Math.round(target * eased));

        if (progress < 1) {
          frameId = window.requestAnimationFrame(animate);
        }
      };

      frameId = window.requestAnimationFrame(animate);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
          }
        },
        { threshold: 0.25 }
      );

      observer.observe(node);
    } else {
      startAnimation();
    }

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [target, duration]);

  const formatNumber = (value) => {
    if (format === "lakh") {
      const lakhValue = value / 100000;
      return `${lakhValue.toFixed(1)} Lakh`;
    }

    if (format === "indian") {
      return value.toLocaleString("en-IN");
    }

    return value.toLocaleString("en-IN");
  };

  return (
    <span ref={ref}>
      {formatNumber(count)}
      {suffix}
    </span>
  );
}

function preloadImage(src) {
  const image = new Image();
  image.decoding = "async";
  image.src = src;
}

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [trustVisible, setTrustVisible] = useState(false);

  const resumeTimer = useRef(null);
  const trustStripRef = useRef(null);

  const slide = slides[activeSlide];
  const isEmergencySlide = slide.cta === "Emergency Services";

  const showSlide = (index, pauseAfterInteraction = true) => {
    const nextIndex = (index + slides.length) % slides.length;
    setActiveSlide(nextIndex);

    if (pauseAfterInteraction) {
      setInteractionPaused(true);

      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = window.setTimeout(() => {
        setInteractionPaused(false);
      }, 9000);
    }
  };

  const showPrevious = () => {
    showSlide(activeSlide - 1);
  };

  const showNext = () => {
    showSlide(activeSlide + 1);
  };

  useEffect(() => {
    const preloadRemainingSlides = () => {
      slides.slice(1).forEach((item) => {
        if (item.image) preloadImage(item.image);
      });
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(preloadRemainingSlides, {
        timeout: 2200,
      });

      return () => window.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(preloadRemainingSlides, 900);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (interactionPaused || document.hidden) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [interactionPaused]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setInteractionPaused(true);
      } else {
        window.clearTimeout(resumeTimer.current);
        resumeTimer.current = window.setTimeout(() => {
          setInteractionPaused(false);
        }, 1800);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.clearTimeout(resumeTimer.current);
    };
  }, []);

  useEffect(() => {
    const node = trustStripRef.current;
    if (!node) return undefined;

    if (!("IntersectionObserver" in window)) {
      setTrustVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTrustVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        className="hero-section"
        aria-label="Excelcare Hospital main banner"
        aria-roledescription="carousel"
      >

        <div className="hero-bg-stack" aria-hidden="true">
          {slides.map((item, index) => (
            <img
              key={`${item.headline}-${index}`}
              src={item.image}
              alt=""
              className={`hero-bg-img${index === activeSlide ? " is-active" : ""}`}
              style={{
                objectPosition: item.imagePosition || "center center",
              }}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              width="1600"
              height="900"
              onError={(event) => {
                if (item.fallbackImage && event.currentTarget.src !== item.fallbackImage) {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = item.fallbackImage;
                }
              }}
            />
          ))}
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <div
            key={`${slide.headline}-${activeSlide}`}
            className="hero-left hero-copy-enter"
            aria-live="polite"
          >
<div className="location-tag">
              <MapPin size={13} strokeWidth={2.1} aria-hidden="true" />
              <span>Banashankari &middot; Bangalore</span>
            </div>

            <h1 className="hero-title">
              {slide.headline}
              <br />
              <em>{slide.headlineLine2}</em>
            </h1>

            <p className="hero-subtitle">{slide.sub}</p>

            <div className="hero-actions">
              <Link to={slide.link} className="primary-btn">
                <span>{slide.cta}</span>
                <ChevronRight size={17} aria-hidden="true" />
              </Link>

              <a
                href={
                  isEmergencySlide
                    ? "tel:08049058810"
                    : "tel:08049058888"
                }
                className="call-link"
                aria-label={
                  isEmergencySlide
                    ? "Call Excelcare Hospital emergency line at 080 4905 8810"
                    : "Call Excelcare Hospital at 080 4905 8888"
                }
              >
                <span className="call-link-icon" aria-hidden="true">
                  <Phone size={17} />
                </span>
                <span className="call-link-copy">
                  <small>
                    {isEmergencySlide ? "Emergency" : "Call us"}
                  </small>
                  <strong>
                    {isEmergencySlide ? "080 4905 8810" : "080 4905 8888"}
                  </strong>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-navigation">
          <button
            type="button"
            className="hero-arrow"
            onClick={showPrevious}
            aria-label="Show previous slide"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="slide-controls" aria-label="Choose hero slide">
            {slides.map((item, index) => (
              <button
                key={item.headline}
                type="button"
                className={index === activeSlide ? "active" : ""}
                onClick={() => showSlide(index)}
                aria-label={`Show slide ${index + 1}: ${item.headline} ${item.headlineLine2}`}
                aria-current={index === activeSlide ? "true" : undefined}
              >
                <span />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="hero-arrow"
            onClick={showNext}
            aria-label="Show next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div
          ref={trustStripRef}
          className={`trust-strip${trustVisible ? " is-visible" : ""}`}
          aria-label="Excelcare Hospital highlights"
        >
          <div className="trust-grid">
            <div className="trust-item">
              <div className="trust-number">
                <CountUp target={15} suffix="+" />
              </div>
              <div className="trust-label">
                <span className="trust-label-full">Specialties</span>
                <span className="trust-label-short">Specialties</span>
              </div>
            </div>

            <div className="trust-item">
              <div className="trust-number">24/7</div>
              <div className="trust-label">
                <span className="trust-label-full">Emergency Care</span>
                <span className="trust-label-short">Emergency</span>
              </div>
            </div>

            <div className="trust-item">
              <div className="trust-number">NABH</div>
              <div className="trust-label">
                <span className="trust-label-full">Accredited</span>
                <span className="trust-label-short">Accredited</span>
              </div>
            </div>

            <div className="trust-item">
              <div className="trust-number">
                <CountUp target={360000} suffix="+" format="lakh" />
              </div>
              <div className="trust-label">
                <span className="trust-label-full">Patients Cared For</span>
                <span className="trust-label-short">Patients</span>
              </div>
            </div>

            <div className="trust-item trust-item-last">
              <div className="trust-number">
                <CountUp target={30} suffix="+" />
              </div>
              <div className="trust-label">
                <span className="trust-label-full">Consultant Doctors</span>
                <span className="trust-label-short">Doctors</span>
              </div>
            </div>
          </div>
        </div>

      </section>

      <style>{`
        .hero-section,
        .hero-section *,
        .trust-strip,
        .trust-strip * {
          box-sizing: border-box;
        }

        .hero-section {
          position: relative;
          min-height: clamp(520px, 78svh, 730px);
          overflow: hidden;
          display: flex;
          align-items: center;
          background: ${BRAND_TEAL};
          font-family: "DM Sans", sans-serif;
          isolation: isolate;
          touch-action: auto;
          overscroll-behavior: auto;
        }

        .hero-announcement-strip {
          position: absolute;
          top: 0;
          right: 0;
          left: 0;
          z-index: 6;
          min-height: 44px;
          border-bottom: 1px solid rgba(215, 181, 109, 0.42);
          background: rgba(5, 72, 74, 0.96);
          box-shadow: 0 8px 24px rgba(0, 36, 40, 0.14);
          -webkit-backdrop-filter: blur(14px);
          backdrop-filter: blur(14px);
        }

        .hero-announcement-inner {
          width: min(1280px, 100%);
          min-height: 44px;
          margin: 0 auto;
          padding: 7px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .hero-announcement-copy {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .hero-announcement-badge {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: ${BRAND_GOLD};
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .hero-announcement-text {
          min-width: 0;
          color: rgba(255, 255, 255, 0.92);
          font-size: 13px;
          font-weight: 600;
          line-height: 1.35;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .hero-announcement-text strong {
          color: #ffffff;
          font-weight: 900;
          letter-spacing: 0.03em;
        }

        .hero-announcement-divider {
          margin: 0 7px;
          color: ${BRAND_GOLD};
        }

        .hero-announcement-link {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: ${BRAND_GOLD};
          font-size: 12px;
          font-weight: 900;
          text-decoration: none;
          white-space: nowrap;
          transition: color 180ms ease, transform 180ms ease;
        }

        .hero-announcement-link:hover {
          color: #ffffff;
          transform: translateX(2px);
        }

        .hero-bg-stack {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          background: ${BRAND_TEAL};
        }

        .hero-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          opacity: 0;
          transform: scale(1.025);
          filter: saturate(0.92) contrast(1.03);
          transition:
            opacity 850ms ease,
            transform 6500ms ease;
          will-change: opacity;
        }

        .hero-bg-img.is-active {
          opacity: 1;
          transform: scale(1);
        }





        .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(
              90deg,
              rgba(13, 129, 130, 0.94) 0%,
              rgba(13, 129, 130, 0.78) 45%,
              rgba(13, 129, 130, 0.34) 100%
            );
        }

        .hero-content {
          position: relative;
          z-index: 2;
          width: min(1280px, 100%);
          margin: 0 auto;
          padding: 76px 32px 182px;
        }

        .hero-left {
          max-width: 700px;
        }

        .hero-copy-enter {
          animation: heroCopyIn 560ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .hero-copy-enter > * {
          opacity: 0;
          animation: heroItemIn 620ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .hero-copy-enter > :nth-child(1) {
          animation-delay: 80ms;
        }

        .hero-copy-enter > :nth-child(2) {
          animation-delay: 150ms;
        }

        .hero-copy-enter > :nth-child(3) {
          animation-delay: 220ms;
        }

        .hero-copy-enter > :nth-child(4) {
          animation-delay: 290ms;
        }

        @keyframes heroCopyIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroItemIn {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .location-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 18px;
          color: ${BRAND_GOLD};
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .hero-title {
          max-width: 820px;
          margin: 0 0 18px;
          color: #ffffff;
          font-family: "DM Serif Display", serif;
          font-size: 64px;
          font-weight: 400;
          line-height: 1;
          letter-spacing: -0.035em;
          text-wrap: balance;
        }

        .hero-title em {
          color: ${BRAND_GOLD};
          font-style: italic;
          font-weight: 400;
          font-size: inherit;
        }

        .hero-subtitle {
          max-width: 610px;
          margin: 0;
          color: rgba(255, 255, 255, 0.92);
          font-size: clamp(15px, 1.45vw, 19px);
          line-height: 1.7;
        }

        .hero-actions {
          display: grid;
          grid-template-columns: repeat(2, 220px);
          align-items: stretch;
          gap: 14px;
          margin-top: 38px;
        }

        .primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: 100%;
          min-height: 54px;
          padding: 0 16px;
          text-align: center;
          border-radius: 999px;
          background: ${BRAND_GOLD};
          color: ${DARK_TEAL};
          box-shadow:
            0 14px 34px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          font-size: 15px;
          font-weight: 800;
          text-decoration: none;
          transition:
            transform 200ms ease,
            box-shadow 200ms ease,
            background 200ms ease;
        }

        .primary-btn:hover {
          transform: translateY(-2px);
          background: #e0bf79;
          box-shadow: 0 18px 38px rgba(0, 0, 0, 0.24);
        }

        .call-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          min-height: 54px;
          padding: 0 16px;
          border: 1px solid rgba(215, 181, 109, 0.62);
          border-radius: 999px;
          background: ${DARK_TEAL};
          color: #ffffff;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
          text-decoration: none;
          transition:
            transform 200ms ease,
            border-color 200ms ease,
            background 200ms ease;
        }

        .call-link:hover {
          transform: translateY(-2px);
          border-color: ${BRAND_GOLD};
          background: ${BRAND_TEAL};
        }

        .call-link-icon {
          display: inline-grid;
          place-items: center;
          width: 40px;
          height: 40px;
          flex: 0 0 40px;
          border-radius: 50%;
          background: ${BRAND_GOLD};
          color: ${DARK_TEAL};
        }

        .call-link-copy {
          display: grid;
          gap: 1px;
          line-height: 1.1;
          text-align: left;
        }

        .call-link-copy small {
          color: rgba(255, 255, 255, 0.72);
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .call-link-copy strong {
          color: #ffffff;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.035em;
          white-space: nowrap;
        }

        .hero-navigation {
          position: absolute;
          left: 50%;
          bottom: 114px;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 12px;
          transform: translateX(-50%);
        }

        .hero-arrow {
          display: inline-grid;
          place-items: center;
          width: 38px;
          height: 38px;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.34);
          border-radius: 50%;
          background: ${DARK_TEAL};
          color: #ffffff;
          cursor: pointer;
          transition:
            background 180ms ease,
            transform 180ms ease;
        }

        .hero-arrow:hover {
          transform: translateY(-2px);
          background: ${BRAND_TEAL};
        }

        .slide-controls {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 7px 9px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 999px;
          background: ${DARK_TEAL};
        }

        .slide-controls button {
          display: grid;
          place-items: center;
          width: 22px;
          height: 20px;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
        }

        .slide-controls button span {
          display: block;
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.62);
          transition:
            width 220ms ease,
            background 220ms ease;
        }

        .slide-controls button.active span {
          width: 22px;
          background: ${BRAND_GOLD};
        }

        .primary-btn:focus-visible,
        .call-link:focus-visible,
        .hero-arrow:focus-visible,
        .slide-controls button:focus-visible {
          outline: 3px solid rgba(255, 255, 255, 0.92);
          outline-offset: 3px;
        }

        .trust-strip {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          z-index: 3;
          overflow: hidden;
          border-top: 1px solid rgba(215, 181, 109, 0.52);
          background:
            radial-gradient(
              circle at 50% -40%,
              rgba(255, 255, 255, 0.16),
              transparent 48%
            ),
            linear-gradient(
              135deg,
              rgba(13, 129, 130, 0.97),
              rgba(13, 129, 130, 0.94) 52%,
              rgba(13, 129, 130, 0.98)
            );
          box-shadow:
            0 -12px 34px rgba(0, 37, 42, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.12);
          -webkit-backdrop-filter: blur(18px) saturate(125%);
          backdrop-filter: blur(18px) saturate(125%);
          font-family: "DM Sans", sans-serif;
        }

        .trust-strip::before {
          position: absolute;
          inset: 0 0 auto;
          height: 52%;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.08),
            rgba(255, 255, 255, 0)
          );
          content: "";
          pointer-events: none;
        }

        .trust-grid {
          position: relative;
          z-index: 1;
          width: min(1280px, 100%);
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
        }

        .trust-item {
          position: relative;
          min-height: 92px;
          padding: 14px 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.035),
            rgba(255, 255, 255, 0)
          );
          text-align: center;
          opacity: 0;
          transform: translateY(20px) scale(0.98);
          transition:
            opacity 560ms ease,
            transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .trust-item::after {
          position: absolute;
          top: 18%;
          right: 0;
          width: 1px;
          height: 64%;
          background: linear-gradient(
            180deg,
            transparent,
            rgba(255, 255, 255, 0.22),
            transparent
          );
          content: "";
        }

        .trust-strip.is-visible .trust-item {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .trust-strip.is-visible .trust-item:nth-child(1) {
          transition-delay: 60ms;
        }

        .trust-strip.is-visible .trust-item:nth-child(2) {
          transition-delay: 130ms;
        }

        .trust-strip.is-visible .trust-item:nth-child(3) {
          transition-delay: 200ms;
        }

        .trust-strip.is-visible .trust-item:nth-child(4) {
          transition-delay: 270ms;
        }

        .trust-strip.is-visible .trust-item:nth-child(5) {
          transition-delay: 340ms;
        }

        .trust-strip.is-visible .trust-number {
          animation: trustNumberIn 620ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes trustNumberIn {
          from {
            opacity: 0;
            transform: scale(0.82);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .trust-item:last-child {
          border-right: 0;
        }

        .trust-item:last-child::after {
          display: none;
        }

        .trust-number {
          margin-bottom: 0;
          color: ${BRAND_GOLD};
          font-size: clamp(23px, 2.3vw, 31px);
          font-weight: 850;
          line-height: 1;
          letter-spacing: -0.035em;
          text-shadow: 0 2px 12px rgba(215, 181, 109, 0.16);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .trust-label {
          color: rgba(255, 255, 255, 0.92);
          font-size: 10px;
          font-weight: 800;
          line-height: 1.4;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .trust-label-short {
          display: none;
        }

        @media (max-width: 1024px) {
          .hero-section {
            min-height: clamp(500px, 70svh, 660px);
          }

          .hero-content {
            padding: 70px 24px 176px;
          }

          .trust-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
          }

          .trust-item {
            min-height: 86px;
            border-bottom: 0;
          }

          .trust-item-last {
            grid-column: auto;
          }
        }

        @media (max-width: 767px) {
          .hero-announcement-strip {
            min-height: 46px;
          }

          .hero-announcement-inner {
            min-height: 46px;
            padding: 7px 18px;
            gap: 10px;
          }

          .hero-announcement-copy {
            gap: 9px;
            overflow: hidden;
          }

          .hero-announcement-badge {
            font-size: 9px;
            letter-spacing: 0.08em;
          }

          .hero-announcement-badge svg {
            width: 12px;
            height: 12px;
          }

          .hero-announcement-text {
            font-size: 11px;
          }

          .hero-announcement-extra {
            display: none;
          }

          .hero-announcement-link {
            font-size: 0;
            gap: 0;
          }

          .hero-announcement-link::before {
            content: "View";
            font-size: 10px;
          }

          .hero-announcement-link svg {
            width: 13px;
            height: 13px;
          }

          .hero-section {
            min-height: 0;
            height: clamp(490px, 60svh, 560px);
            align-items: center;
          }

          .hero-bg-img {
            object-position: center center;
          }

          .hero-overlay {
            background:
              linear-gradient(
                180deg,
                rgba(13, 129, 130, 0.84) 0%,
                rgba(13, 129, 130, 0.62) 42%,
                rgba(13, 129, 130, 0.88) 100%
              );
          }

          .hero-content {
            padding: 62px 22px 132px;
          }

          .hero-left {
            max-width: 560px;
          }

          .location-tag {
            margin-bottom: 11px;
            font-size: 9.5px;
            letter-spacing: 1.15px;
          }



          .hero-title {
            margin-bottom: 12px;
            font-size: 42px;
            line-height: 1;
          }

          .hero-subtitle {
            max-width: 92%;
            font-size: 13.5px;
            line-height: 1.5;
          }

          .hero-actions {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            align-items: stretch;
            width: min(100%, 360px);
            gap: 8px;
            margin-top: 24px;
          }

          .primary-btn {
            width: 100%;
            min-height: 46px;
            padding: 0 10px;
            gap: 5px;
            font-size: 11.5px;
            white-space: normal;
            line-height: 1.2;
          }

          .call-link {
            width: 100%;
            min-width: 0;
            min-height: 46px;
            gap: 7px;
            padding: 0 10px;
          }

          .call-link-icon {
            width: 34px;
            height: 34px;
            flex-basis: 34px;
          }

          .call-link-copy {
            min-width: 0;
          }

          .call-link-copy small {
            font-size: 7px;
            letter-spacing: 0.1em;
          }

          .call-link-copy strong {
            font-size: 12px;
            letter-spacing: 0.02em;
          }

          .hero-navigation {
            bottom: 73px;
            gap: 7px;
          }

          .hero-arrow {
            width: 31px;
            height: 31px;
            border-color: rgba(255, 255, 255, 0.26);
            background: rgba(13, 129, 130, 0.82);
          }

          .slide-controls {
            gap: 4px;
            padding: 5px 7px;
            background: rgba(13, 129, 130, 0.82);
          }

          .slide-controls button {
            width: 17px;
            height: 17px;
          }

          .slide-controls button.active span {
            width: 16px;
          }

          .trust-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
          }

          .trust-item {
            min-width: 0;
            min-height: 64px;
            padding: 8px 2px 7px;
            gap: 4px;
            border-right: 0;
            border-bottom: 0;
          }

          .trust-item:nth-child(2),
          .trust-item:nth-child(4) {
            border-right: 0;
          }

          .trust-item:nth-child(5) {
            grid-column: auto;
            border-right: 0;
            border-bottom: 0;
          }

          .trust-number {
            width: 100%;
            margin-bottom: 0;
            font-size: clamp(14.5px, 4.1vw, 17px);
            line-height: 1;
          }

          .trust-label {
            width: 100%;
            font-size: clamp(6.8px, 1.85vw, 7.6px);
            line-height: 1;
            letter-spacing: 0.38px;
            white-space: nowrap;
          }

          .trust-label-full {
            display: none;
          }

          .trust-label-short {
            display: inline;
          }
        }

        @media (max-width: 430px) {
          .hero-section {
            height: clamp(480px, 58svh, 530px);
          }

          .hero-content {
            padding: 78px 18px 126px;
          }

          .hero-title {
            font-size: 36px;
            line-height: 1;
          }

          .hero-subtitle {
            max-width: 100%;
            font-size: 13.5px;
          }

          .hero-navigation {
            bottom: 71px;
          }

        }

        @media (max-width: 360px) {
          .hero-section {
            height: 478px;
          }

          .hero-content {
            padding: 74px 16px 122px;
          }

          .hero-title {
            font-size: 32px;
            line-height: 1;
          }

          .hero-subtitle {
            font-size: 13px;
          }

          .hero-actions {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 6px;
          }

          .primary-btn {
            padding-inline: 8px;
            font-size: 10.75px;
          }

          .call-link {
            gap: 5px;
            padding: 0 8px;
          }

          .call-link-icon {
            width: 32px;
            height: 32px;
            flex-basis: 32px;
          }

          .call-link-copy strong {
            font-size: 11px;
          }

          .hero-arrow {
            width: 30px;
            height: 30px;
          }
        }

        @media (min-width: 1600px) {
          .hero-section {
            min-height: 740px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-bg-img,
          .hero-copy-enter,
          .primary-btn,
          .hero-arrow,
          .slide-controls button span {
            animation: none;
            transition: none;
          }

          .hero-copy-enter > *,
          .trust-item,
          .trust-number {
            opacity: 1;
            transform: none;
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
