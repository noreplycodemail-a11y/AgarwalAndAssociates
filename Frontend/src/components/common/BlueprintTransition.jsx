import { useRef } from "react";

import AboutSection2 from "../AboutSection2";

import blueprint from "../../assets/banner/blueprint.png";

import useBlueprintTransition from "../../hooks/useBlueprintTransition";

export default function BlueprintTransition() {
  const wrapperRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useBlueprintTransition({
    wrapperRef,
    overlayRef,
    contentRef,
  });

  return (
    <div
      ref={wrapperRef}
      className="relative w-full bg-[#F7F4EF] lg:h-[240svh]"
    >
      {/* ================= STICKY STAGE (NO GSAP PIN-SPACER) ================= */}
      <div className="relative isolate w-full overflow-hidden bg-[#F7F4EF] lg:sticky lg:top-0 lg:h-[100svh]">
        {/* ================= ABOUT SECTION ================= */}

        <div
          ref={contentRef}
          className="relative z-0 w-full lg:h-full lg:flex lg:items-center"
        >
          <div className="w-full">
            <AboutSection2 animatedByParent />
          </div>
        </div>

        {/* ================= BLUEPRINT OVERLAY ================= */}

        <div
          ref={overlayRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 hidden lg:block pointer-events-none overflow-hidden bg-[#F7F4EF]"
        >
          <img
            src={blueprint}
            alt=""
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center select-none"
          />
        </div>
      </div>
    </div>
  );
}