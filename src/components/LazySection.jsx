import { useEffect, useRef, useState } from "react";

export default function LazySection({
  children,
  minHeight = "500px",
  rootMargin = "350px",
}) {
  const sectionRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) return undefined;

    const element = sectionRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin,
        threshold: 0.01,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [shouldRender, rootMargin]);

  return (
    <div
      ref={sectionRef}
      style={{
        minHeight: shouldRender ? "auto" : minHeight,
      }}
    >
      {shouldRender ? children : null}
    </div>
  );
}