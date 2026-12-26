import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ================= ORGANIC PAPER CUT =================

function createPaperCut(progress, width, height) {
  const cx = width / 2;
  const cy = height / 2;

  const maxRadius = Math.hypot(cx, cy) * 1.3;

  const radius = progress * maxRadius;

  // Starting position: complete blueprint visible
  if (progress <= 0.001) {
    return "polygon(0 0, 100% 0, 100% 100%, 0 100%)";
  }

  // Complete outer rectangle
  const outer = [
    "0px 0px",
    `${width}px 0px`,
    `${width}px ${height}px`,
    `0px ${height}px`,
    "0px 0px",
  ];

  // Irregular inner opening (96 pts: smooth organic edge, half the clip-path cost)
  const inner = [];
  const points = 96;

  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2;

    const variation =
      1 +
      0.075 * Math.sin(angle * 7) +
      0.045 * Math.cos(angle * 13) +
      0.025 * Math.sin(angle * 23) +
      0.012 * Math.cos(angle * 41);

    const r = radius * variation;

    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;

    inner.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  }

  const allPoints = [
    ...outer,
    ...inner,
    inner[0],
    "0px 0px",
  ];

  return "polygon(evenodd, " + allPoints.join(", ") + ")";
}

// ================= BLUEPRINT TRANSITION HOOK =================

export default function useBlueprintTransition({
  wrapperRef,
  overlayRef,
  contentRef,
}) {
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const overlay = overlayRef.current;
    const content = contentRef.current;

    if (!wrapper || !overlay || !content) return;

    const mm = gsap.matchMedia();

    // ================= DESKTOP ANIMATION (CSS STICKY + NON-PINNING SCROLLTRIGGER) =================

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const progress = { value: 0 };
          let lastRendered = -1;

          const items = content.querySelectorAll("[data-about-reveal]");

          let width = overlay.clientWidth;
          let height = overlay.clientHeight;

          // Update blueprint opening
          function updateClip(force = false) {
            if (!force && Math.abs(progress.value - lastRendered) < 0.002) {
              return;
            }
            lastRendered = progress.value;

            const clip = createPaperCut(progress.value, width, height);
            overlay.style.clipPath = clip;
            overlay.style.webkitClipPath = clip;
          }

          // Update dimensions on resize
          function updateDimensions() {
            width = overlay.clientWidth;
            height = overlay.clientHeight;
            updateClip(true);
          }

          // ================= INITIAL STATE =================

          gsap.set(overlay, {
            opacity: 1,
            visibility: "visible",
          });

          // Keep About content ready behind blueprint
          gsap.set(items, {
            opacity: 1,
            y: 0,
          });

          updateDimensions();

          // ================= SCROLL TIMELINE (NO pin: true -> ZERO pin-spacer DOM conflict) =================

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              invalidateOnRefresh: true,
              onRefresh: updateDimensions,
              markers: false,
            },
          });

          // Phase 1: Show complete blueprint briefly
          timeline.to(progress, {
            value: 0,
            duration: 0.15,
            ease: "none",
          });

          // Phase 2: Center-out irregular paper opening
          timeline.to(
            progress,
            {
              value: 1,
              duration: 0.85,
              ease: "none",
              onUpdate: () => updateClip(false),
            },
            0.15
          );

          // Hide blueprint only after full reveal
          timeline.set(
            overlay,
            {
              visibility: "hidden",
            },
            1
          );
        }, wrapper);

        return () => {
          ctx.revert();
          overlay.style.removeProperty("clip-path");
          overlay.style.removeProperty("-webkit-clip-path");
        };
      }
    );

    // ================= MOBILE FALLBACK =================

    mm.add(
      "(max-width: 1023px), (prefers-reduced-motion: reduce)",
      () => {
        gsap.set(overlay, {
          autoAlpha: 0,
        });

        const items = content.querySelectorAll("[data-about-reveal]");

        gsap.set(items, {
          opacity: 1,
          y: 0,
        });
      }
    );

    return () => mm.revert();
  }, [wrapperRef, overlayRef, contentRef]);
}