import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useProcessAnimation({
  sectionRef,
  desktopTrackRef,
  mobileTrackRef,
  onStepChange,
}) {
  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reducedMotion } =
          context.conditions;

        const track = desktop
          ? desktopTrackRef.current
          : mobileTrackRef.current;

        if (!track) return;

        // =====================================
        // GET BUILDINGS IN CORRECT PHASE ORDER
        // =====================================

        const buildings = Array.from(
          track.querySelectorAll("[data-villa-phase]")
        ).sort(
          (a, b) =>
            Number(a.dataset.villaPhase) -
            Number(b.dataset.villaPhase)
        );

        const nodes = Array.from(
          track.querySelectorAll("[data-milestone]")
        ).sort(
          (a, b) =>
            Number(a.dataset.milestone) -
            Number(b.dataset.milestone)
        );

        const maskPath = track.querySelector(
          "[data-path-mask]"
        );

        if (!maskPath || buildings.length !== 4) {
          return;
        }

        const totalLength = maskPath.getTotalLength();

        const strokes = track.querySelectorAll(
          "[data-villa-stroke], [data-villa-detail]"
        );

        const layers = track.querySelectorAll(
          "[data-villa-layer]"
        );

        const materials = track.querySelectorAll(
          "[data-villa-material]"
        );

        // =====================================
        // REDUCED MOTION SUPPORT
        // =====================================

        if (reducedMotion) {
          gsap.set(buildings, {
            autoAlpha: 1,
          });

          gsap.set(strokes, {
            strokeDashoffset: 0,
          });

          gsap.set([...layers, ...materials], {
            opacity: 1,
            y: 0,
          });

          gsap.set(maskPath, {
            strokeDasharray: totalLength,
            strokeDashoffset: 0,
          });

          onStepChange?.(3);

          return;
        }

        // =====================================
        // INITIAL HIDDEN STATE
        // =====================================

        onStepChange?.(-1);

        gsap.set(buildings, {
          autoAlpha: 0,
        });

        strokes.forEach((path) => {
          if (
            typeof path.getTotalLength !== "function"
          ) {
            return;
          }

          const length = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        gsap.set(layers, {
          opacity: 0,
          y: 6,
        });

        gsap.set(materials, {
          opacity: 0,
        });

        gsap.set(maskPath, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });

        // =====================================
        // CALCULATE MILESTONE POSITIONS
        // =====================================

        function getMilestoneLength(index) {
          if (desktop) {
            const distances = [
              135,
              489,
              843,
              1197,
            ];

            return Math.min(
              distances[index],
              totalLength
            );
          }

          const svg = maskPath.ownerSVGElement;
          const node = nodes[index];

          if (!svg || !node) {
            return (
              totalLength * ((index + 1) / 4)
            );
          }

          const svgRect =
            svg.getBoundingClientRect();

          const nodeRect =
            node.getBoundingClientRect();

          const nodeCenter =
            nodeRect.top + nodeRect.height / 2;

          const ratio = gsap.utils.clamp(
            0,
            1,
            (nodeCenter - svgRect.top) /
              Math.max(svgRect.height, 1)
          );

          return totalLength * ratio;
        }

        // =====================================
        // MASTER ANIMATION TIMELINE
        // =====================================

        const phaseTimes = [];

        let previousStep = -1;

        const tl = gsap.timeline({
          paused: true,

          defaults: {
            ease: "power1.out",
          },

          onUpdate: () => {
            const currentTime = tl.time();

            let nextStep = -1;

            phaseTimes.forEach(
              (phaseTime, index) => {
                if (currentTime >= phaseTime) {
                  nextStep = index;
                }
              }
            );

            if (nextStep !== previousStep) {
              previousStep = nextStep;

              onStepChange?.(nextStep);
            }
          },
        });

        // =====================================
        // SEQUENTIAL BUILDING CONSTRUCTION
        // =====================================

        buildings.forEach((building, index) => {
          const phaseStrokes =
            building.querySelectorAll(
              "[data-villa-stroke]"
            );

          const phaseDetails =
            building.querySelectorAll(
              "[data-villa-detail]"
            );

          const phaseLayers =
            building.querySelectorAll(
              "[data-villa-layer]"
            );

          const phaseMaterials =
            building.querySelectorAll(
              "[data-villa-material]"
            );

          // STEP 1:
          // Reveal red dotted line up to circle

          tl.to(maskPath, {
            strokeDashoffset: () =>
              totalLength -
              getMilestoneLength(index),

            duration: 0.6,
            ease: "none",
          });

          // STEP 2:
          // Activate the current circular milestone

          phaseTimes[index] = tl.duration();

          tl.addLabel(`phase-${index}`);

          // STEP 3:
          // Show current building container

          tl.set(building, {
            autoAlpha: 1,
          });

          // STEP 4:
          // Draw architectural structural lines

          if (phaseStrokes.length) {
            tl.to(phaseStrokes, {
              strokeDashoffset: 0,
              duration: 0.35,

              stagger: {
                amount: 0.35,
                from: "start",
              },

              ease: "power1.inOut",
            });
          }

          // STEP 5:
          // Draw windows, doors and blueprint details

          if (phaseDetails.length) {
            tl.to(phaseDetails, {
              strokeDashoffset: 0,
              duration: 0.25,

              stagger: {
                amount: 0.25,
                from: "start",
              },

              ease: "power1.out",
            });
          }

          // STEP 6:
          // Construct 3D model from foundation to roof

          if (phaseLayers.length) {
            tl.to(phaseLayers, {
              opacity: 1,
              y: 0,
              duration: 0.3,

              stagger: {
                amount: 0.35,
                from: "start",
              },

              ease: "power2.out",
            });
          }

          // STEP 7:
          // Reveal final glass and wooden materials

          if (phaseMaterials.length) {
            tl.to(phaseMaterials, {
              opacity: 1,
              duration: 0.25,

              stagger: {
                amount: 0.15,
                from: "start",
              },

              ease: "power2.out",
            });
          }

          // The next phase starts only after
          // the current building is complete.
        });

        // =====================================
        // COMPLETE THE REMAINING DOTTED LINE
        // =====================================

        tl.to(maskPath, {
          strokeDashoffset: 0,
          duration: 0.3,
          ease: "none",
        });

        // =====================================
        // OVERALL ANIMATION SPEED
        // =====================================

        tl.timeScale(0.85);

        // =====================================
        // VIEWPORT TRIGGERED ANIMATION
        // =====================================

        ScrollTrigger.create({
  trigger: track,

  start: desktop
    ? "top 45%"
    : "top 75%",

  end: "bottom top",

  onEnter: () => {
    tl.play();
  },

  onLeave: () => {
    tl.progress(1).pause();
  },

  onEnterBack: () => {
    tl.progress(1).pause();
  },

  onLeaveBack: () => {
    tl.pause(0);

    previousStep = -1;

    onStepChange?.(-1);
  },

  pin: false,

  invalidateOnRefresh: true,
});      },
      section
    );

    return () => {
      mm.revert();
    };
  }, [
    sectionRef,
    desktopTrackRef,
    mobileTrackRef,
    onStepChange,
  ]);
}