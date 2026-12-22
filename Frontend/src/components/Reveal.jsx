import React, { useEffect, useRef, useState } from "react";

const VARIANT_HIDDEN = {
  up: "opacity-0 translate-y-8",
  down: "opacity-0 -translate-y-8",
  left: "opacity-0 -translate-x-8",
  right: "opacity-0 translate-x-8",
  scale: "opacity-0 scale-[0.96]",
  fade: "opacity-0",
};

const VARIANT_VISIBLE = {
  up: "opacity-100 translate-y-0",
  down: "opacity-100 translate-y-0",
  left: "opacity-100 translate-x-0",
  right: "opacity-100 translate-x-0",
  scale: "opacity-100 scale-100",
  fade: "opacity-100",
};

/**
 * Lightweight IntersectionObserver scroll-reveal component.
 * Uses GPU-composited transforms and respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 700,
  className = "",
  threshold = 0.12,
  as: Tag = "div",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const hiddenClass = VARIANT_HIDDEN[variant] || VARIANT_HIDDEN.up;
  const visibleClass = VARIANT_VISIBLE[variant] || VARIANT_VISIBLE.up;

  return (
    <Tag
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all will-change-transform ${
        visible ? visibleClass : hiddenClass
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
