import { useEffect, useRef, useState } from "react";

const BRAND_TEAL = "#0D8182";
const DARK_TEAL = "#064F55";
const BRAND_GOLD = "#d7b56d";

const testimonials = [
  {
    id: 1,
    quote:
      "I had admitted my wife, aged 62 years, for a total right knee replacement. From the admission process to the discharge process, it was a hassle-free experience. The surgery team led by Dr. Kincha and Dr. Karthik were highly skilled and did a commendable job. The post-operative nursing team were true professionals. A special thanks to Smt. Shilpa and Smt. Devika, who made our stay a home away from home. Thank you, team Excelcare, for being so excellent.",
    name: "B. S. Kishen",
    descriptor: "Family member of a knee replacement patient",
    source: "Google Review",
    initials: "BK",
    link: "https://share.google/qjhOX4yUWfoRwWvTl",
  },
  {
    id: 2,
    quote:
      "I would like to express my heartfelt appreciation to Excel Care Hospital for the excellent care my mother received during her surgery. Special thanks to Dr. Sujay B R for his exceptional expertise, compassion, and the time he took to clearly explain the procedure. All the doctors and staff, including the front desk, billing and insurance team, displayed genuine empathy toward both the patient and the family.",
    name: "Patient’s Family",
    descriptor: "Surgery care experience",
    source: "Google Review",
    initials: "PF",
    link: "https://share.google/56txQFADkwfy1E08u",
  },
  {
    id: 3,
    quote:
      "We recently had our grandmother admitted at Excel Care Hospital, Bangalore, and our experience was nothing short of exceptional. A special mention to Devika from the admin team. Her warmth, understanding and promptness made the entire admission process smooth and stress-free. Her support truly stood out.",
    name: "Patient’s Family",
    descriptor: "Inpatient admission experience",
    source: "Google Review",
    initials: "PF",
    link: "https://share.google/buE2gUi6MlFWuGzjD",
  },
  {
    id: 4,
    quote:
      "Overall treatment was good. The services were good, and the staff and doctors were excellent in every way. I especially appreciated the emergency department. Everyone was kind and knowledgeable. Dr. Sujay B R and his team performed the surgery smoothly and supported me even after discharge. I am feeling well now and am grateful for the care I received.",
    name: "Surgery Patient",
    descriptor: "General surgery and emergency care",
    source: "Google Review",
    initials: "SP",
    link: "https://share.google/ZW5abQ69Gw1Yt6CTk",
  },
  {
    id: 5,
    quote:
      "I met Dr. Suma and Dr. Jyothi for consultation. They were knowledgeable and had a positive attitude toward helping the patient recover. Both doctors explained the treatment options clearly and communicated in a way that made the patient and family feel comfortable and reassured.",
    name: "Consultation Patient",
    descriptor: "Outpatient consultation",
    source: "Google Review",
    initials: "CP",
    link: "https://share.google/hmrKW5WB2D2nITZGW",
  },
  {
    id: 6,
    quote:
      "This hospital is like a second home for us. The staff are friendly, and we feel comfortable with them in every aspect. The doctors are experienced and provide good treatment. The pharmacy is open throughout the day, the hospital is maintained very neatly, and the nurses and maintenance staff are well behaved. We would definitely recommend Excelcare to friends and relatives.",
    name: "Patient’s Family",
    descriptor: "Long-term hospital experience",
    source: "Google Review",
    initials: "PF",
    link: "https://share.google/2MSqLCaCAR3I3PzeX",
  },
  {
    id: 7,
    quote:
      "My family member was treated here. It is a wonderful facility with a clean environment and a great group of medical professionals, including surgeons, doctors, physiotherapists, nurses and dieticians. They have a clear process to support patients through treatment and recovery. The staff and housekeeping team were constantly helping people around. Highly recommended.",
    name: "Patient’s Family",
    descriptor: "Treatment and recovery experience",
    source: "Google Review",
    initials: "PF",
    link: "https://share.google/Msxs4MD4QBAddduTz",
  },
];

export default function PatientTestimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const getIndex = (offset) =>
    (current + offset + testimonials.length) % testimonials.length;

  const previous = () => {
    setCurrent((value) =>
      value === 0 ? testimonials.length - 1 : value - 1
    );
  };

  const next = () => {
    setCurrent((value) =>
      value === testimonials.length - 1 ? 0 : value + 1
    );
  };

  const goTo = (index) => {
    setCurrent(index);
  };

  useEffect(() => {
    if (paused) return undefined;

    const timer = window.setInterval(() => {
      setCurrent((value) =>
        value === testimonials.length - 1 ? 0 : value + 1
      );
    }, 5500);

    return () => {
      window.clearInterval(timer);
    };
  }, [paused]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    touchEndX.current = null;
    setPaused(true);
  };

  const handleTouchMove = (event) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      setPaused(false);
      return;
    }

    const distance = touchStartX.current - touchEndX.current;

    if (distance > 45) {
      next();
    }

    if (distance < -45) {
      previous();
    }

    touchStartX.current = null;
    touchEndX.current = null;

    window.setTimeout(() => {
      setPaused(false);
    }, 2500);
  };

  const visibleTestimonials = [
    testimonials[getIndex(-1)],
    testimonials[getIndex(0)],
    testimonials[getIndex(1)],
  ];

  return (
    <>
      <style>{`
        .patient-stories-section,
        .patient-stories-section * {
          box-sizing: border-box;
        }

        /* Remove the unused height reserved by the homepage lazy wrapper. */
        .home-lazy-section:has(.patient-stories-section) {
          min-height: 0 !important;
          height: auto !important;
          margin-bottom: 0 !important;
        }

        .patient-stories-section {
          position: relative;
          overflow: hidden;
          width: 100%;
          min-height: 0;
          margin: 0;
          padding: 58px 24px 48px;
          background: linear-gradient(
            135deg,
            ${DARK_TEAL} 0%,
            ${BRAND_TEAL} 52%,
            ${DARK_TEAL} 100%
          );
          font-family: "DM Sans", Inter, Arial, sans-serif;
        }

        .patient-stories-section::before {
          display: none;
          content: none;
        }

        .patient-stories-section::after {
          display: none;
          content: none;
        }

        .patient-stories-container {
          position: relative;
          z-index: 1;
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
        }

        .patient-stories-header {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(280px, 390px);
          align-items: end;
          gap: 60px;
          margin-bottom: 36px;
        }

        .patient-stories-kicker {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 14px;
          color: ${BRAND_GOLD};
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .patient-stories-kicker::before {
          content: "";
          width: 31px;
          height: 1px;
          background: ${BRAND_GOLD};
        }

        .patient-stories-title {
          margin: 0;
          color: #ffffff;
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif;
          font-size: clamp(41px, 5vw, 61px);
          font-weight: 400;
          line-height: 1.04;
          letter-spacing: -0.035em;
        }

        .patient-stories-header-copy {
          margin: 0;
          color: rgba(255, 255, 255, 0.82);
          font-size: 18px;
          line-height: 1.7;
          font-weight: 500;
        }

        .patient-stories-carousel {
          position: relative;
          min-height: 410px;
          user-select: none;
          touch-action: pan-y;
        }

        .patient-stories-cards {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: end;
          gap: 22px;
          min-height: 385px;
        }

        .patient-story-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 340px;
          overflow: visible;
          padding: 54px 24px 22px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 17px;
          background:
            linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.11),
              rgba(255, 255, 255, 0.05)
            );
          box-shadow: 0 24px 55px rgba(0, 0, 0, 0.19);
          opacity: 0.66;
          transform: translateY(40px) scale(0.94);
          transition:
            opacity 480ms ease,
            transform 480ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 350ms ease,
            background 350ms ease,
            box-shadow 350ms ease;
        }

        .patient-story-card.active {
          z-index: 3;
          min-height: 385px;
          opacity: 1;
          transform: translateY(0) scale(1);
          border-color: rgba(215, 181, 109, 0.5);
          background:
            linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.16),
              rgba(255, 255, 255, 0.08)
            );
          box-shadow: 0 32px 75px rgba(0, 0, 0, 0.28);
        }

        .patient-story-card:hover {
          opacity: 1;
          transform: translateY(24px) scale(0.97);
          border-color: rgba(255, 255, 255, 0.45);
        }

        .patient-story-card.active:hover {
          transform: translateY(-6px) scale(1);
          border-color: rgba(215, 181, 109, 0.75);
        }

        .patient-story-avatar {
          position: absolute;
          top: -34px;
          left: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 72px;
          height: 72px;
          border: 5px solid ${BRAND_TEAL};
          border-radius: 50%;
          background: ${DARK_TEAL};
          color: #ffffff;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.24);
          font-size: 17px;
          font-weight: 700;
          letter-spacing: 0.04em;
          transform: translateX(-50%);
        }

        .patient-story-card.active .patient-story-avatar {
          background: ${BRAND_GOLD};
          color: ${DARK_TEAL};
        }

        .patient-story-stars {
          display: flex;
          gap: 4px;
          margin-bottom: 13px;
        }

        .patient-story-star {
          color: ${BRAND_GOLD};
          font-size: 15px;
          line-height: 1;
        }

        .patient-story-quote {
          display: -webkit-box;
          overflow: hidden;
          margin: 0 0 17px;
          color: rgba(255, 255, 255, 0.90);
          font-family: "DM Sans", Inter, Arial, sans-serif;
          font-size: 17px;
          font-style: italic;
          line-height: 1.68;
          -webkit-line-clamp: 8;
          -webkit-box-orient: vertical;
        }

        .patient-story-card.active .patient-story-quote {
          color: rgba(255, 255, 255, 0.98);
          font-size: 18px;
          -webkit-line-clamp: 9;
        }

        .patient-story-footer {
          margin-top: auto;
          padding-top: 13px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .patient-story-name {
          margin: 0 0 5px;
          color: #ffffff;
          font-size: 18px;
          font-weight: 800;
        }

        .patient-story-descriptor {
          margin: 0 0 8px;
          color: rgba(255, 255, 255, 0.74);
          font-size: 15.5px;
          line-height: 1.5;
        }

        .patient-story-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: ${BRAND_GOLD};
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-decoration: none;
          text-transform: uppercase;
        }

        .patient-story-link span {
          font-size: 14px;
          transition: transform 200ms ease;
        }

        .patient-story-link:hover span {
          transform: translateX(4px);
        }

        .patient-stories-controls {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 22px;
        }

        .patient-stories-arrows {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
        }

        .patient-stories-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.07);
          color: #ffffff;
          cursor: pointer;
          font-size: 18px;
          transition:
            transform 200ms ease,
            border-color 200ms ease,
            background 200ms ease,
            color 200ms ease;
        }

        .patient-stories-arrow:hover {
          transform: translateY(-2px);
          border-color: ${BRAND_GOLD};
          background: ${BRAND_GOLD};
          color: ${DARK_TEAL};
        }

        .patient-stories-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .patient-stories-dot {
          width: 7px;
          height: 7px;
          padding: 0;
          border: none;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.28);
          cursor: pointer;
          transition:
            width 220ms ease,
            background 220ms ease;
        }

        .patient-stories-dot.active {
          width: 26px;
          background: ${BRAND_GOLD};
        }

        .patient-stories-review-count {
          position: absolute;
          right: 0;
          top: 14px;
          color: rgba(255, 255, 255, 0.72);
          font-size: 14px;
          letter-spacing: 0.05em;
        }

        .patient-stories-progress {
          width: 100%;
          height: 2px;
          margin-top: 16px;
          overflow: hidden;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.1);
        }

        .patient-stories-progress-bar {
          width: 0;
          height: 100%;
          border-radius: inherit;
          background: ${BRAND_GOLD};
        }

        .patient-stories-progress-bar.running {
          animation: patientStoryProgress 5500ms linear forwards;
        }

        @keyframes patientStoryProgress {
          from {
            width: 0;
          }

          to {
            width: 100%;
          }
        }

        @media (max-width: 900px) {
          .patient-stories-header {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .patient-stories-header-copy {
            max-width: 650px;
          }

          .patient-stories-cards {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .patient-story-card:first-child {
            display: none;
          }
        }

        @media (max-width: 650px) {
          .patient-stories-section {
            padding: 32px 14px 26px;
          }

          .patient-stories-container {
            width: 100%;
          }

          .patient-stories-title {
            max-width: 340px;
            font-size: 34px;
            line-height: 1.06;
          }

          .patient-stories-header {
            gap: 10px;
            margin-bottom: 31px;
          }

          .patient-stories-kicker {
            margin-bottom: 9px;
          }

          .patient-stories-header-copy {
            display: -webkit-box;
            overflow: hidden;
            font-size: 17px;
            line-height: 1.6;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
          }

          .patient-stories-carousel {
            min-height: auto;
          }

          .patient-stories-cards {
            display: block;
            min-height: auto;
          }

          .patient-story-card {
            display: none;
          }

          .patient-story-card.active {
            display: flex;
            min-height: 0;
            padding: 43px 17px 15px;
            transform: none;
          }

          .patient-story-card.active:hover {
            transform: translateY(-4px);
          }

          .patient-story-avatar {
            top: -27px;
            width: 56px;
            height: 56px;
            border-width: 4px;
            font-size: 14px;
          }

          .patient-story-stars {
            gap: 3px;
            margin-bottom: 12px;
          }

          .patient-story-star {
            font-size: 13px;
          }

          .patient-story-card.active .patient-story-quote {
            margin-bottom: 14px;
            font-size: 17px;
            line-height: 1.62;
            -webkit-line-clamp: 7;
          }

          .patient-story-footer {
            padding-top: 13px;
          }

          .patient-story-name {
            margin-bottom: 3px;
          }

          .patient-story-descriptor {
            margin-bottom: 6px;
          }

          .patient-stories-controls {
            display: grid;
            grid-template-columns: auto 1fr auto;
            align-items: center;
            gap: 12px;
            margin-top: 12px;
          }

          .patient-stories-arrows {
            justify-content: center;
            width: auto;
          }

          .patient-stories-dots {
            width: auto;
            justify-content: center;
          }

          .patient-stories-review-count {
            position: static;
            margin: 0;
            text-align: center;
          }

          .patient-stories-progress {
            margin-top: 10px;
          }

          .patient-stories-arrow {
            width: 38px;
            height: 38px;
          }
        }

        @media (max-width: 420px) {
          .patient-stories-title {
            font-size: 31px;
          }

          .patient-story-card.active {
            padding-right: 17px;
            padding-left: 17px;
          }

          .patient-stories-arrow {
            width: 36px;
            height: 36px;
          }

          .patient-stories-dots {
            gap: 6px;
          }

          .patient-stories-dot {
            width: 6px;
            height: 6px;
          }

          .patient-stories-dot.active {
            width: 20px;
          }
        }

        @media (max-width: 650px) {
          .patient-stories-kicker {
            font-size: 13.5px !important;
          }

          .patient-story-name {
            font-size: 18px !important;
          }

          .patient-story-descriptor {
            font-size: 15.5px !important;
          }

          .patient-story-link {
            font-size: 14px !important;
          }

          .patient-stories-review-count {
            font-size: 13.5px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .patient-story-card,
          .patient-stories-arrow,
          .patient-stories-dot,
          .patient-story-link span,
          .patient-stories-progress-bar {
            animation: none;
            transition: none;
          }

          .patient-stories-progress-bar.running {
            width: 100%;
          }
        }
      `}</style>

      <section className="patient-stories-section">
        <div className="patient-stories-container">
          <div className="patient-stories-header">
            <div>
              <p className="patient-stories-kicker">Patient experiences</p>

              <h2 className="patient-stories-title">
                What our patients and families say
              </h2>
            </div>

            <p className="patient-stories-header-copy">
              Real experiences shared by patients and families who trusted
              Excelcare for consultations, surgery, emergency support and
              recovery.
              Individual experiences vary from person to person.
            </p>
          </div>

          <div
            className="patient-stories-carousel"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="patient-stories-cards">
              {visibleTestimonials.map((testimonial, index) => {
                const isActive = index === 1;

                return (
                  <article
                    key={`${testimonial.id}-${current}-${index}`}
                    className={`patient-story-card${isActive ? " active" : ""}`}
                  >
                    <div className="patient-story-avatar">
                      {testimonial.initials}
                    </div>

                    <div className="patient-story-stars">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <span
                          key={starIndex}
                          className="patient-story-star"
                          aria-hidden="true"
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    <p className="patient-story-quote">
                      “{testimonial.quote}”
                    </p>

                    <div className="patient-story-footer">
                      <p className="patient-story-name">{testimonial.name}</p>

                      <p className="patient-story-descriptor">
                        {testimonial.descriptor}
                      </p>

                      <a
                        href={testimonial.link}
                        target="_blank"
                        rel="noreferrer"
                        className="patient-story-link"
                        aria-label={`Read ${testimonial.name}'s Google review`}
                      >
                        {testimonial.source}
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="patient-stories-progress">
              <div
                key={`${current}-${paused}`}
                className={`patient-stories-progress-bar${
                  paused ? "" : " running"
                }`}
              />
            </div>
          </div>

          <div className="patient-stories-controls">
            <div className="patient-stories-arrows">
              <button
                type="button"
                className="patient-stories-arrow"
                onClick={previous}
                aria-label="View previous patient story"
              >
                ←
              </button>

              <button
                type="button"
                className="patient-stories-arrow"
                onClick={next}
                aria-label="View next patient story"
              >
                →
              </button>
            </div>

            <div className="patient-stories-dots">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  className={`patient-stories-dot${
                    current === index ? " active" : ""
                  }`}
                  onClick={() => goTo(index)}
                  aria-label={`View patient story ${index + 1}`}
                />
              ))}
            </div>

            <span className="patient-stories-review-count">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
