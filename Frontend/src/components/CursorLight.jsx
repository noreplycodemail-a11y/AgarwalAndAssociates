import React, { useEffect, useRef } from "react";

/**
 * Full-site subtle architectural CAD blueprint lens & drafting hairlines.
 * Works gracefully on both dark and light sections with zero X/Y text,
 * keeping the native OS cursor intact for natural responsiveness.
 */
export default function CursorLight() {
  const layerRef = useRef(null);
  const gridRef = useRef(null);
  const lightRef = useRef(null);
  const hLineRef = useRef(null);
  const vLineRef = useRef(null);
  const tickRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;
    let active = false;
    let rafId = null;

    const setVisibility = (visible) => {
      if (layerRef.current) {
        layerRef.current.style.opacity = visible ? "1" : "0";
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!active) {
        active = true;
        curX = targetX;
        curY = targetY;
        setVisibility(true);
      }

      scheduleFrame();
    };

    const handleLeave = () => {
      active = false;
      setVisibility(false);
    };

    const handleEnter = () => {
      active = true;
      setVisibility(true);
      scheduleFrame();
    };

    const animate = () => {
      rafId = null;

      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.14;
      curY += dy * 0.14;

      const x = curX.toFixed(1);
      const y = curY.toFixed(1);

      if (gridRef.current) {
        const mask = `radial-gradient(circle 250px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 46%, rgba(0,0,0,0) 100%)`;
        gridRef.current.style.maskImage = mask;
        gridRef.current.style.webkitMaskImage = mask;
      }

      if (lightRef.current) {
        lightRef.current.style.background = `radial-gradient(circle 340px at ${x}px ${y}px, rgba(255,232,198,0.14) 0%, rgba(255,255,255,0.04) 45%, transparent 72%)`;
      }

      if (hLineRef.current) {
        hLineRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
        hLineRef.current.style.background = `linear-gradient(90deg, transparent ${Math.max(
          0,
          curX - 220
        )}px, rgba(135,135,140,0.38) ${x}px, transparent ${curX + 220}px)`;
      }

      if (vLineRef.current) {
        vLineRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
        vLineRef.current.style.background = `linear-gradient(180deg, transparent ${Math.max(
          0,
          curY - 170
        )}px, rgba(135,135,140,0.38) ${y}px, transparent ${curY + 170}px)`;
      }

      if (tickRef.current) {
        tickRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }

      if (active && (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25)) {
        scheduleFrame();
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990] opacity-0 transition-opacity duration-500 overflow-hidden"
    >
      {/* Subtle CAD Grid visible gently on both dark and light sections */}
      <div
        ref={gridRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(135,135,140,0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(135,135,140,0.12) 1px, transparent 1px),
            linear-gradient(to right, rgba(135,135,140,0.24) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(135,135,140,0.24) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px, 24px 24px, 96px 96px, 96px 96px",
        }}
      />

      {/* Warm Studio Illumination (illuminates dark sections, vanishes on white) */}
      <div ref={lightRef} className="absolute inset-0 mix-blend-screen" />

      {/* Delicate Horizontal & Vertical Drafting Hairlines */}
      <div
        ref={hLineRef}
        className="absolute top-0 left-0 right-0 h-px will-change-transform"
      />
      <div
        ref={vLineRef}
        className="absolute top-0 bottom-0 left-0 w-px will-change-transform"
      />

      {/* Subtle Red Precision Intersection Mark */}
      <div
        ref={tickRef}
        className="absolute top-0 left-0 w-3.5 h-3.5 will-change-transform"
      >
        <span className="absolute inset-0 rounded-full border border-[#ef1c24]/65" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#ef1c24]" />
      </div>
    </div>
  );
}
