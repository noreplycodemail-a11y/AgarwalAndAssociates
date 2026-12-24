import React, { useRef, useState, useId } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { useProcessAnimation } from "../hooks/useProcessAnimation";

import {
  VillaConceptSvg,
  VillaBlueprintSvg,
  VillaModelSvg,
  VillaCompletedSvg,
} from "./VillaIllustrations";

// ========================================
// PROCESS DATA
// ========================================

const STEPS = [
  {
    id: 1,
    phase: "PHASE 01",
    num: "01",
    title: "Concept Ready",
    description:
      "Laying the foundation with creative brainstorming, site study, and spatial goals.",
    deliverables: ["Site Analysis", "Design Brief"],
    Illustration: VillaConceptSvg,
  },
  {
    id: 2,
    phase: "PHASE 02",
    num: "02",
    title: "Idea Works!",
    description:
      "Refining bold architectural concepts to align seamlessly with your vision and budget.",
    deliverables: ["Moodboards", "Space Planning"],
    Illustration: VillaBlueprintSvg,
  },
  {
    id: 3,
    phase: "PHASE 03",
    num: "03",
    title: "Prototyping Ideas",
    description:
      "Creating detailed 3D visualizations, scale models, and precision CAD blueprints.",
    deliverables: ["3D Renders", "CAD Blueprints"],
    Illustration: VillaModelSvg,
  },
  {
    id: 4,
    phase: "PHASE 04",
    num: "04",
    title: "Execution",
    description:
      "Turning approved designs into enduring landmarks with rigorous on-site supervision.",
    deliverables: ["Site Supervision", "Handover"],
    Illustration: VillaCompletedSvg,
  },
];

const DESKTOP_PATH =
  "M 15 82 H 300 V 28 H 600 V 82 H 900 V 28 H 1185";

const DESKTOP_NODES = [
  { x: "12.5%", y: "74.545%" },
  { x: "37.5%", y: "25.455%" },
  { x: "62.5%", y: "74.545%" },
  { x: "87.5%", y: "25.455%" },
];

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

// ========================================
// DOTTED SVG PATH
// ========================================

function DottedPath({
  path,
  viewBox,
  maskId,
  className = "",
}) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="1240"
          height="840"
        >
          <path
            d={path}
            fill="none"
            stroke="white"
            strokeWidth="10"
            data-path-mask
          />
        </mask>
      </defs>

      {/* Neutral Dotted Path */}
      <path
        d={path}
        fill="none"
        stroke="#C5C0B8"
        strokeWidth="1.8"
        strokeDasharray="5 7"
        vectorEffect="non-scaling-stroke"
      />

      {/* Animated Red Dotted Path */}
      <path
        d={path}
        fill="none"
        stroke="#B6242B"
        strokeWidth="2"
        strokeDasharray="5 7"
        vectorEffect="non-scaling-stroke"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

// ========================================
// NUMBERED MILESTONE
// ========================================

function Milestone({ step, reached }) {
  return (
    <span
      className={`
        w-9 h-9 rounded-full
        border flex items-center justify-center
        text-[11px] font-medium
        transition-colors duration-300
        ${
          reached
            ? "bg-[#B6242B] border-[#B6242B] text-white"
            : "bg-[#F8F7F4] border-[#B6242B]/60 text-[#82796E]"
        }
      `}
    >
      {step.num}
    </span>
  );
}

// ========================================
// PHASE TITLE
// ========================================

function PhaseTitle({ step }) {
  return (
    <h3
      className="
        text-center text-sm xl:text-base
        font-semibold text-[#171717]
      "
    >
      {step.title}
    </h3>
  );
}

// ========================================
// BUILDING ILLUSTRATION
// ========================================

function Building({ step, index }) {
  const Illustration = step.Illustration;

  return (
    <div
      data-villa-phase={index}
      className="
        invisible w-full max-w-[280px]
        mx-auto
      "
    >
      <Illustration className="w-full h-auto" />
    </div>
  );
}

// ========================================
// ACTIVE PHASE DETAILS
// ========================================

function PhaseDetails({ step }) {
  return (
    <div className="flex items-start gap-5">
      <span
        className="
          text-5xl sm:text-6xl
          text-[#B6242B] italic
          leading-none
        "
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
        }}
      >
        {step.num}
      </span>

      <div>
        <h3
          className="
            text-xl sm:text-2xl
            font-semibold mb-2
          "
        >
          {step.title}
        </h3>

        <p
          className="
            text-sm leading-relaxed
            text-[#62605B] max-w-xl
          "
        >
          {step.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-3">
          {step.deliverables.map((tag) => (
            <span
              key={tag}
              className="
                text-[10px] uppercase
                tracking-wider
                border border-[#B6242B]/25
                text-[#B6242B]
                px-2.5 py-1
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ========================================
// MAIN SECTION
// ========================================

export default function HowWeWork() {
  const [activeStep, setActiveStep] = useState(-1);

  const sectionRef = useRef(null);
  const desktopTrackRef = useRef(null);
  const mobileTrackRef = useRef(null);

  const uniqueId = useId().replace(/:/g, "");

  const desktopMaskId = `${uniqueId}-desktop-mask`;
  const mobileMaskId = `${uniqueId}-mobile-mask`;

  useProcessAnimation({
    sectionRef,
    desktopTrackRef,
    mobileTrackRef,
    onStepChange: setActiveStep,
  });

  const currentStep = STEPS[Math.max(activeStep, 0)];

  return (
    <section
      ref={sectionRef}
      aria-label="How We Work"
      className="
        relative bg-[#F8F7F4]
        text-[#171717]
        py-10 lg:py-12
      "
      style={{
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <div
        className="
          container mx-auto
          max-w-[1440px]
          px-5 sm:px-8 lg:px-10 xl:px-12
        "
      >
        {/* ========================================
            EDITORIAL INDEX
        ======================================== */}

        <div
          className="
            flex items-center justify-between
            border-b border-[#D8D4CD]
            pb-3 mb-5
          "
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#B6242B]" />

            <span
              className="
                text-xs tracking-[0.2em]
                uppercase text-[#82796E]
              "
            >
              Our Process
            </span>
          </div>

          <span
            className="
              text-[10px] sm:text-xs
              tracking-widest
              text-[#82796E]
            "
          >
            04 / HOW WE WORK
          </span>
        </div>

        {/* ========================================
            HEADER
        ======================================== */}

        <div
          className="
            flex flex-col lg:flex-row
            lg:items-center justify-between
            gap-4 mb-6
          "
        >
          <h2
            className="
              text-3xl sm:text-4xl lg:text-5xl
              font-semibold tracking-tight
              leading-tight
            "
          >
            How We{" "}

            <span
              className="italic text-[#B6242B]"
              style={{
                fontFamily:
                  "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Work.
            </span>
          </h2>

          <p
            className="
              text-sm sm:text-base
              text-[#62605B]
              max-w-md leading-relaxed
            "
          >
            A transparent, precision-driven workflow
            taking your vision from initial sketch
            to built landmark.
          </p>
        </div>

        {/* ========================================
            DESKTOP ARCHITECTURAL JOURNEY
        ======================================== */}

        <div
          ref={desktopTrackRef}
          className="hidden lg:block relative"
          style={GRID_STYLE}
        >
          {/* TOP ROW */}

          <div
            className="
              grid grid-cols-4
              items-end
              h-[175px] xl:h-[195px]
            "
          >
            {STEPS.map((step, index) => (
              <div
                key={step.id}
                className="
                  flex flex-col
                  items-center justify-end
                  px-3
                "
              >
                {index % 2 === 0 ? (
                  <Building step={step} index={index} />
                ) : (
                  <div className="pb-1">
                    <PhaseTitle step={step} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* STEPPED DOTTED LINE */}

          <div className="relative w-full h-[100px]">
            <DottedPath
              path={DESKTOP_PATH}
              viewBox="0 0 1200 110"
              maskId={desktopMaskId}
              className="w-full h-full overflow-visible"
            />

            {STEPS.map((step, index) => (
              <div
                key={step.id}
                data-milestone={index}
                className="
                  absolute
                  -translate-x-1/2
                  -translate-y-1/2
                  z-10
                "
                style={{
                  left: DESKTOP_NODES[index].x,
                  top: DESKTOP_NODES[index].y,
                }}
              >
                <Milestone
                  step={step}
                  reached={index <= activeStep}
                />
              </div>
            ))}
          </div>

          {/* BOTTOM ROW */}

          <div
            className="
              grid grid-cols-4
              items-start
              h-[175px] xl:h-[195px]
            "
          >
            {STEPS.map((step, index) => (
              <div
                key={step.id}
                className="
                  flex flex-col
                  items-center justify-start
                  px-3
                "
              >
                {index % 2 === 1 ? (
                  <Building step={step} index={index} />
                ) : (
                  <div className="pt-1">
                    <PhaseTitle step={step} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ========================================
            DESKTOP PHASE PROGRESS
        ======================================== */}

        <div
          className="
            hidden lg:grid grid-cols-4
            gap-3 mt-5
          "
        >
          {STEPS.map((step, index) => (
            <div key={step.id}>
              <div
                className={`
                  h-[2px] w-full mb-3
                  transition-colors duration-500
                  ${
                    index <= activeStep
                      ? "bg-[#B6242B]"
                      : "bg-[#D8D4CD]"
                  }
                `}
              />

              <span
                className="
                  text-[11px] tracking-wider
                  text-[#B6242B]
                "
              >
                {step.phase}
              </span>

              <h3
                className="
                  text-sm font-semibold
                  mt-1
                "
              >
                {step.title}
              </h3>
            </div>
          ))}
        </div>

        {/* ONLY ACTIVE PHASE CONTENT */}

        <div
          className="
            hidden lg:block
            border-t border-[#D8D4CD]
            mt-6 pt-5
            min-h-[145px]
          "
        >
          <PhaseDetails step={currentStep} />
        </div>

        {/* ========================================
            MOBILE ARCHITECTURAL JOURNEY
        ======================================== */}

        <div
          ref={mobileTrackRef}
          className="
            lg:hidden relative
            pl-12
          "
          style={GRID_STYLE}
        >
          <DottedPath
            path="M 6 0 V 800"
            viewBox="0 0 12 800"
            maskId={mobileMaskId}
            className="
              absolute left-3
              top-0 bottom-0
              w-3 h-full
            "
          />

          <div className="space-y-8">
            {STEPS.map((step, index) => (
              <div
                key={step.id}
                className="relative"
              >
                <div
                  data-milestone={index}
                  className="
                    absolute -left-12 top-1
                  "
                >
                  <Milestone
                    step={step}
                    reached={index <= activeStep}
                  />
                </div>

                <span
                  className="
                    text-[10px] tracking-widest
                    text-[#B6242B]
                  "
                >
                  {step.phase}
                </span>

                <h3
                  className="
                    text-lg font-semibold
                    mt-1 mb-2
                  "
                >
                  {step.title}
                </h3>

                <Building
                  step={step}
                  index={index}
                />

                <p
                  className="
                    text-sm leading-relaxed
                    text-[#62605B] mt-3
                  "
                >
                  {step.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {step.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="
                        text-[10px] uppercase
                        text-[#B6242B]
                        border border-[#B6242B]/25
                        px-2 py-1
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================
            BOTTOM CTA
        ======================================== */}

        <div
          className="
            mt-6 pt-5
            border-t border-[#D8D4CD]
            flex flex-col sm:flex-row
            sm:items-center justify-between
            gap-4
          "
        >
          <p className="text-sm text-[#62605B]">
            Ready to take your project from{" "}

            <span className="font-semibold text-[#171717]">
              Concept to Reality?
            </span>
          </p>

          <Link
            to="/contact"
            className="
              inline-flex items-center gap-3
              text-xs uppercase font-semibold
              tracking-wider
              text-[#B6242B]
              group
            "
          >
            Start Your Project

            <span
              className="
                w-9 h-9 rounded-full
                border border-[#B6242B]/50
                flex items-center justify-center
                group-hover:bg-[#B6242B]
                group-hover:text-white
                transition-colors duration-300
              "
            >
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}