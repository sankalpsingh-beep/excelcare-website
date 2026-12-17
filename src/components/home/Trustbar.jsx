import { useEffect, useRef, useState } from "react";

const metrics = [
  { value: 15, suffix: "+", label: "Specialties" },
  { value: 24, suffix: "/7", label: "ICU & ER" },
  { value: "NABH", suffix: "", label: "Accredited", isText: true },
  { value: 360000, suffix: "+", label: "Patients Served", compact: true },
];

function CountUp({ target, suffix, duration = 1200, isText, compact }) {
  const [display, setDisplay] = useState(isText ? target : 0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (isText) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);

          const start = performance.now();

          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setDisplay(Math.floor(eased * target));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [target, duration, started, isText]);

  const formatted =
    compact && typeof display === "number" && display >= 1000
      ? (display / 1000).toFixed(display % 1000 === 0 ? 0 : 1) + "k"
      : display;

  return (
    <span ref={ref} className="trust-value">
      {formatted}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  return (
    <>
     <style>{`
  .trust-bar {
    width: 100%;
    padding: 0;
    margin: 0;
    background: #0D8182 !important;
    background-color: #0D8182 !important;
  }

  .trust-bar-inner {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    min-height: 64px;
    background: #0D8182 !important;
    background-color: #0D8182 !important;
  }

  .trust-metric {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    padding: 12px 8px;
    background: #0D8182 !important;
    background-color: #0D8182 !important;
  }

  .trust-metric:not(:last-child)::after {
    content: "";
    position: absolute;
    right: 0;
    top: 20%;
    height: 60%;
    width: 1px;
    background: rgba(255, 255, 255, 0.18);
  }

  .trust-value {
    font-family: "DM Sans", sans-serif;
    font-size: clamp(16px, 4.5vw, 20px);
    font-weight: 800;
    color: #d7b56d !important;
    line-height: 1;
    letter-spacing: -0.3px;
  }

  .trust-label {
    font-family: "DM Sans", sans-serif;
    font-size: clamp(7px, 1.8vw, 8px);
    font-weight: 700;
    color: rgba(255, 255, 255, 0.86) !important;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    text-align: center;
    line-height: 1.2;
  }

  /* force same color as QuickActionGrid */
  .trust-bar,
  .trust-bar-inner,
  .trust-metric,
  section .trust-bar,
  section .trust-bar-inner,
  section .trust-metric {
    background: #0D8182 !important;
    background-color: #0D8182 !important;
  }

  @media (max-width: 360px) {
    .trust-value {
      font-size: 15px;
    }

    .trust-label {
      font-size: 6.5px;
      letter-spacing: 0.5px;
    }
  }
`}</style>

      <div className="trust-bar">
        <div className="trust-bar-inner">
          {metrics.map((m, i) => (
            <div key={i} className="trust-metric">
              <CountUp
                target={m.value}
                suffix={m.suffix}
                isText={m.isText}
                compact={m.compact}
              />
              <span className="trust-label">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}