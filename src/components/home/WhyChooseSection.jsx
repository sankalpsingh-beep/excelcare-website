import { useEffect, useRef, useState } from "react";
import whyChooseImage from "../../assets/images/Homepage/why-choose-excelcare.jpg";

const reasons = [
  {
    id: "affordable",
    number: "01",
    title: "Accessible Healthcare",
    description:
      "Modern hospital facilities and dependable medical care designed to remain accessible to patients and families.",
    proof: "Health packages from ₹999",
    href: "/health-packages",
  },
  {
    id: "emergency",
    number: "02",
    title: "Emergency Care, 24/7",
    description:
      "Round-the-clock emergency, ambulance and intensive care support whenever urgent medical attention is needed.",
    proof: "Call 080 4905 8810",
    tel: "tel:08049058810",
  },
  {
    id: "icu",
    number: "03",
    title: "Advanced Critical Care",
    description:
      "A fully equipped ICU supported by ventilators, continuous ECG monitoring and on-site dialysis facilities.",
    proof: "24/7 critical care support",
    href: "/services",
  },
  {
    id: "physicians",
    number: "04",
    title: "Founded by Physicians",
    description:
      "Established by doctors trained at leading hospitals in the USA and UK, bringing global standards closer to South Bangalore.",
    proof: "USA and UK-trained physicians",
    href: "/about",
  },
  {
    id: "diagnosis",
    number: "05",
    title: "Advanced Diagnostics",
    description:
      "Our multidisciplinary specialists use advanced diagnostic support to evaluate complex cases and enable accurate, timely clinical decisions.",
    proof: "15+ specialist disciplines",
  },
];

export default function WhyChooseSection() {
  const sectionRef = useRef(null);

  const [sectionVisible, setSectionVisible] = useState(false);
  const [expandedReason, setExpandedReason] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }

      observer.disconnect();
    };
  }, []);


  const handleReasonClick = (index) => {
    setExpandedReason((current) => (current === index ? null : index));
  };

  return (
    <>
      <style>{`
        .why-section,
        .why-section * {
          box-sizing: border-box;
        }

        .why-section {
          position: relative;
          overflow: hidden;
          padding: 96px 24px;
          border-top: 3px solid #D7B56D;
          background: linear-gradient(180deg, #ffffff 0%, #F4FAFA 100%);
          font-family: "DM Sans", Inter, Arial, sans-serif;
        }

        .why-container {
          position: relative;
          z-index: 1;
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
        }

        .why-heading {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(300px, 420px);
          align-items: end;
          gap: 60px;
          margin-bottom: 46px;
        }

        .why-heading > * {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity 560ms ease,
            transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .why-section.visible .why-heading > * {
          opacity: 1;
          transform: translateY(0);
        }

        .why-section.visible .why-heading > :nth-child(1) {
          transition-delay: 60ms;
        }

        .why-section.visible .why-heading > :nth-child(2) {
          transition-delay: 150ms;
        }

        .why-kicker {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 14px;
          color: #0D8182;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .why-kicker::before {
          content: "";
          width: 32px;
          height: 1px;
          background: #0D8182;
        }

        .why-title {
          max-width: 650px;
          margin: 0;
          color: #0D8182;
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif;
          font-size: clamp(42px, 5vw, 62px);
          font-weight: 400;
          line-height: 1.04;
          letter-spacing: -0.035em;
        }

        .why-introduction {
          margin: 0;
          color: #607879;
          font-size: 18px;
          line-height: 1.7;
          font-weight: 500;
        }

        .why-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
          align-items: start;
          gap: 50px;
        }

        .why-image-column {
          position: relative;
          min-height: 500px;
          opacity: 0;
          transform: translateY(12px);
          transition:
            opacity 420ms ease,
            transform 420ms ease;
        }

        .why-section.visible .why-image-column {
          opacity: 1;
          transform: translateX(0);
          transition-delay: 210ms;
        }

        .why-image-frame {
          position: sticky;
          top: 110px;
          height: 500px;
          min-height: 0;
          overflow: hidden;
          border-radius: 26px;
          background: #DDEEEE;
          box-shadow: 0 16px 38px rgba(13, 129, 130, 0.14);
        }

        .why-image-frame::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          background:
            linear-gradient(
              180deg,
              rgba(13, 129, 130, 0.04) 30%,
              rgba(5, 73, 74, 0.78) 100%
            );
          pointer-events: none;
        }

        .why-image {
          width: 100%;
          height: 100%;
          min-height: 0;
          object-fit: cover;
          object-position: center;
          display: block;
          transform: scale(1.025);
          transition: transform 1000ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .why-section.visible .why-image {
          transform: scale(1);
        }

        .why-image-frame:hover .why-image {
          transform: scale(1.015);
        }

        .why-image-content {
          position: absolute;
          right: 34px;
          bottom: 34px;
          left: 34px;
          z-index: 2;
          color: #ffffff;
        }

        .why-image-content > * {
          opacity: 0;
          transform: translateY(12px);
          transition:
            opacity 500ms ease,
            transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .why-section.visible .why-image-content > * {
          opacity: 1;
          transform: translateY(0);
        }

        .why-section.visible .why-image-content > :nth-child(1) {
          transition-delay: 340ms;
        }

        .why-section.visible .why-image-content > :nth-child(2) {
          transition-delay: 420ms;
        }

        .why-section.visible .why-image-content > :nth-child(3) {
          transition-delay: 500ms;
        }

        .why-image-label {
          display: block;
          margin-bottom: 12px;
          color: rgba(255, 255, 255, 0.72);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .why-image-content h3 {
          max-width: 410px;
          margin: 0 0 11px;
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif;
          font-size: clamp(29px, 3vw, 39px);
          font-weight: 400;
          line-height: 1.12;
        }

        .why-image-content p {
          max-width: 390px;
          margin: 0;
          color: rgba(255, 255, 255, 0.88);
          font-size: 17px;
          line-height: 1.65;
          font-weight: 500;
        }

        .why-points-column {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 13px;
        }

        .why-point {
          position: relative;
          overflow: hidden;
          display: grid;
          grid-template-columns: 52px minmax(0, 1fr) auto;
          align-items: start;
          gap: 19px;
          width: 100%;
          min-height: 82px;
          padding: 14px 18px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 18px;
          background: #075F60;
          box-shadow: 0 8px 20px rgba(13, 129, 130, 0.14);
          cursor: pointer;
          text-align: left;
          opacity: 0;
          transform: translateY(10px);
          transition:
            opacity 360ms ease,
            transform 360ms ease,
            background-color 220ms ease,
            border-color 220ms ease,
            box-shadow 220ms ease;
        }

        .why-section.visible .why-point {
          opacity: 1;
          transform: translateY(0);
        }

        .why-point > * {
          opacity: 0;
          transform: translateY(8px);
          transition:
            opacity 420ms ease,
            transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .why-section.visible .why-point > * {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 180ms;
          animation: whyContentIn 440ms 180ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes whyContentIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .why-point::before {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 4px;
          background: #d7b56d;
          opacity: 0;
          transform: scaleY(0.6);
          transition:
            opacity 200ms ease,
            transform 200ms ease;
        }



        .why-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border: 1px solid #d7b56d;
          border-radius: 15px;
          background: #d7b56d;
          color: #075F60;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          transition:
            background-color 200ms ease,
            border-color 200ms ease,
            color 200ms ease;
        }


        .why-point-content {
          min-width: 0;
        }

        .why-point-title {
          display: block;
          margin: 1px 0 7px;
          color: #ffffff;
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif;
          font-size: 24px;
          font-weight: 400;
          line-height: 1.18;
          transition: color 300ms ease;
        }

        .why-point-description {
          display: none;
          overflow: hidden;
          margin: 10px 0 0;
          color: rgba(255, 255, 255, 0.86);
          font-size: 17px;
          line-height: 1.65;
          font-weight: 500;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          transition: color 200ms ease;
        }

        .why-point.expanded .why-point-description {
          display: -webkit-box;
          animation: whyDescriptionIn 240ms ease both;
        }

        @keyframes whyDescriptionIn {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .why-point.expanded .why-point-description {
          color: rgba(255, 255, 255, 0.86);
        }

        .why-proof {
          display: none;
          align-items: center;
          margin-top: 12px;
          color: #d7b56d;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .why-point.expanded .why-proof {
          display: inline-flex;
        }

        .why-point-content::after {
          content: "+";
          position: absolute;
          top: 27px;
          right: 18px;
          color: #d7b56d;
          font-size: 22px;
          font-weight: 400;
          line-height: 1;
        }

        .why-point.expanded .why-point-content::after {
          content: "−";
        }

        .why-point-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          margin-top: 8px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 50%;
          color: rgba(255, 255, 255, 0.82);
          font-size: 16px;
          transition:
            transform 200ms ease,
            background-color 200ms ease,
            color 200ms ease,
            border-color 200ms ease;
        }




        @media (max-width: 980px) {
          .why-heading {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .why-introduction {
            max-width: 680px;
          }

          .why-layout {
            grid-template-columns:
              minmax(290px, 0.85fr)
              minmax(0, 1.15fr);
            gap: 30px;
          }

          .why-image-column {
            min-height: 500px;
          }

          .why-image-frame,
          .why-image {
            height: 500px;
            min-height: 0;
          }

          .why-point {
            grid-template-columns: 46px minmax(0, 1fr);
            min-height: 80px;
          }

          .why-number {
            width: 46px;
            height: 46px;
          }

          .why-point-arrow {
            display: none;
          }
        }

        @media (max-width: 760px) {
          .why-section {
            padding: 65px 15px;
          }

          .why-introduction {
            font-size: 17px;
            line-height: 1.65;
          }

          .why-title {
            font-size: 40px;
          }

          .why-layout {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .why-image-column {
            display: none;
          }

          .why-image-frame {
            position: relative;
            top: auto;
            border-radius: 20px;
          }

          .why-image-content {
            right: 25px;
            bottom: 25px;
            left: 25px;
          }

          .why-points-column {
            gap: 8px;
          }

          .why-point {
            grid-template-columns: 44px minmax(0, 1fr);
            min-height: 0;
            padding: 14px 16px;
            border-radius: 16px;
          }

          .why-number {
            width: 44px;
            height: 44px;
            border-radius: 13px;
          }

          .why-point-title {
            margin: 2px 0 0;
            font-size: 20px;
          }

          .why-point-description,
          .why-proof {
            display: none;
          }

          .why-point.expanded {
            padding-bottom: 16px;
          }

          .why-point.expanded .why-point-description {
            display: -webkit-box;
            margin-top: 10px;
            font-size: 17px;
            line-height: 1.6;
            font-weight: 500;
            -webkit-line-clamp: 5;
          }

          .why-point.expanded .why-proof {
            display: inline-flex;
            margin-top: 8px;
          }


          .why-point-content::after {
            content: "+";
            position: absolute;
            top: 18px;
            right: 16px;
            color: #d7b56d;
            font-size: 22px;
            font-weight: 400;
            line-height: 1;
          }

          .why-point.expanded .why-point-content::after {
            content: "−";
          }
        }

        @media (max-width: 480px) {
          .why-section {
            padding: 55px 13px;
          }

          .why-container {
            width: 100%;
          }

          .why-title {
            font-size: 35px;
          }

          .why-heading {
            margin-bottom: 30px;
          }

          .why-image-column,
          .why-image-frame,
          .why-image {
            min-height: 250px;
          }

          .why-image-content h3 {
            font-size: 28px;
          }

          .why-image-content p {
            font-size: 17px;
            line-height: 1.6;
          }

          .why-point {
            grid-template-columns: 39px minmax(0, 1fr);
            gap: 14px;
            padding: 12px 14px;
          }

          .why-number {
            width: 39px;
            height: 39px;
            border-radius: 12px;
          }

          .why-point-title {
            font-size: 20px;
          }

          .why-point-description {
            font-size: 17px;
            line-height: 1.6;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-heading > *,
          .why-image-column,
          .why-image,
          .why-image-content > *,
          .why-point,
          .why-point > *,
          .why-number,
          .why-point-arrow {
            animation: none;
            transition: none;
          }

          .why-heading > *,
          .why-image-column,
          .why-image-content > *,
          .why-point,
          .why-point > * {
            opacity: 1;
            transform: none;
          }

        }
      `}</style>

      <section
        ref={sectionRef}
        className={`why-section${sectionVisible ? " visible" : ""}`}
      >
        <div className="why-container">
          <div className="why-heading">
            <div>
              <p className="why-kicker">The Excelcare difference</p>

              <h2 className="why-title">Why Choose Us</h2>
            </div>

            <p className="why-introduction">
              Specialist expertise, dependable emergency support and
              patient-focused care brought together in one multispeciality
              hospital.
            </p>
          </div>

          <div className="why-layout">
            <div className="why-image-column">
              <div className="why-image-frame">
                <img
                  src={whyChooseImage}
                  alt="Excelcare medical team supporting a patient"
                  className="why-image"
                  loading="lazy"
                  decoding="async"
                />

                <div className="why-image-content">
                  <span className="why-image-label">Built by physicians</span>

                  <h3>Clinical excellence with compassionate care.</h3>

                  <p>
                    Every part of the patient journey is designed around safety,
                    clarity, comfort and dependable clinical support.
                  </p>
                </div>
              </div>
            </div>

            <div className="why-points-column">
              {reasons.map((reason, index) => (
                <button
                  key={reason.id}
                  type="button"
                  className={`why-point${expandedReason === index ? " expanded" : ""}`}
                  style={{
                    transitionDelay: sectionVisible ? `${index * 45}ms` : "0ms",
                  }}
                  onClick={() => handleReasonClick(index)}
                  aria-expanded={expandedReason === index}
                  aria-controls={`why-description-${reason.id}`}
                  aria-label={`${reason.title}. ${
                    expandedReason === index ? "Hide" : "Show"
                  } details`}
                >
                  <span className="why-number">{reason.number}</span>

                  <span className="why-point-content">
                    <span className="why-point-title">{reason.title}</span>

                    <span
                      id={`why-description-${reason.id}`}
                      className="why-point-description"
                    >
                      {reason.description}
                    </span>

                    <span className="why-proof">{reason.proof}</span>

                  </span>

                  <span className="why-point-arrow">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
