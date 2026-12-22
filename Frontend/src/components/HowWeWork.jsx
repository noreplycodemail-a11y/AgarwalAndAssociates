import React, { useState } from "react";
import { Lightbulb, Box, Ruler, Building2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import bg from "../assets/banner2.jpg";

const STEPS = [
  {
    id: 1,
    phase: "PHASE 01",
    num: "01",
    title: "Concept Ready",
    icon: Box,
    description:
      "Laying the foundation with creative brainstorming, site study, and spatial goals.",
    deliverables: ["Site Analysis", "Design Brief"],
  },
  {
    id: 2,
    phase: "PHASE 02",
    num: "02",
    title: "Idea Works!",
    icon: Lightbulb,
    description:
      "Refining bold architectural concepts to align seamlessly with your vision and budget.",
    deliverables: ["Moodboards", "Space Planning"],
  },
  {
    id: 3,
    phase: "PHASE 03",
    num: "03",
    title: "Prototyping Ideas",
    icon: Ruler,
    description:
      "Creating detailed 3D visualizations, scale models, and precision CAD blueprints.",
    deliverables: ["3D Renders", "CAD Blueprints"],
  },
  {
    id: 4,
    phase: "PHASE 04",
    num: "04",
    title: "Execution",
    icon: Building2,
    description:
      "Turning approved designs into enduring landmarks with rigorous on-site supervision.",
    deliverables: ["Site Supervision", "Handover"],
  },
];

export default function HowWeWork() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      aria-label="How We Work"
      className="relative bg-[#09090b] text-white py-16 md:py-20 lg:py-24 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Blended Architectural Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.09] grayscale"
        style={{ backgroundImage: `url(${bg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#09090b]/85 to-[#09090b]"
      />

      {/* Subtle Architectural Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.75) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] rounded-full bg-[#e61922]/[0.07] blur-[130px]"
      />

      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Top Editorial Index Bar */}
        <Reveal variant="fade" duration={600}>
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 lg:mb-10">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#ef1c24]"
                aria-hidden="true"
              />
              <span className="text-gray-300 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase">
                Our Process
              </span>
            </div>
            <span className="text-xs font-mono tracking-[0.16em] text-white/35">
              04 / HOW WE WORK
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12 lg:mb-14">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
              How We <span className="text-[#ef1c24]">Work</span>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed">
              A transparent, precision-driven workflow taking your vision from
              initial sketch to built landmark.
            </p>
          </Reveal>
        </div>

        {/* Desktop Interactive Connected Timeline Track */}
        <div
          aria-hidden="true"
          className="hidden lg:block relative h-px bg-white/10 mb-8"
        >
          <div
            className="h-full bg-gradient-to-r from-[#e61922] via-[#ef1c24] to-[#ff4d54] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_0_12px_rgba(239,28,36,0.7)]"
            style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }}
          />
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 grid grid-cols-4 gap-6">
            {STEPS.map((step, idx) => {
              const reached = idx <= activeStep;
              return (
                <div key={step.id} className="flex items-center pl-7">
                  <span
                    className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                      reached
                        ? "bg-[#ef1c24] border-[#ef1c24] shadow-[0_0_14px_rgba(239,28,36,0.9)] scale-110"
                        : "bg-[#09090b] border-white/30"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Architectural Phase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeStep;

            return (
              <Reveal
                key={step.id}
                variant="up"
                delay={idx * 85}
                duration={700}
                className="h-full"
              >
                <div
                  onMouseEnter={() => setActiveStep(idx)}
                  onFocus={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  tabIndex={0}
                  className={`group relative h-full flex flex-col p-6 xl:p-7 border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop-blur-sm overflow-hidden cursor-pointer ${
                    isActive
                      ? "bg-[#111115] border-[#ef1c24]/55 -translate-y-1.5 shadow-[0_24px_60px_-20px_rgba(239,28,36,0.4)]"
                      : "bg-white/[0.025] border-white/10 hover:bg-[#111115] hover:border-[#ef1c24]/55 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-20px_rgba(239,28,36,0.4)]"
                  }`}
                >
                  {/* Smooth Crimson Hover Color Overlay Sweep */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#e61922]/30 via-[#e61922]/12 to-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0"
                    }`}
                  />
                  {/* Ambient Top-Right Warm Crimson Spotlight on Hover */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#ef1c24]/25 blur-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 scale-110"
                        : "opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-110"
                    }`}
                  />
                  {/* Corner Architectural L-Ticks */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 w-3 h-3 border-t border-l transition-colors duration-300 ${
                      isActive
                        ? "border-[#ef1c24]"
                        : "border-white/25 group-hover:border-[#ef1c24]"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 right-0 w-3 h-3 border-b border-r transition-colors duration-300 ${
                      isActive
                        ? "border-[#ef1c24]"
                        : "border-white/25 group-hover:border-[#ef1c24]"
                    }`}
                  />

                  {/* Oversized Ghost Step Watermark */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute top-3 right-5 text-6xl font-bold leading-none tracking-tight transition-colors duration-300 ${
                      isActive
                        ? "text-[#ef1c24]/[0.14]"
                        : "text-white/[0.04] group-hover:text-[#ef1c24]/[0.10]"
                    }`}
                  >
                    {step.num}
                  </span>

                  {/* Icon Badge */}
                  <div
                    className={`relative z-10 w-12 h-12 rounded-xl border flex items-center justify-center mb-6 transition-all duration-300 ${
                      isActive
                        ? "bg-[#e61922] border-[#e61922] text-white shadow-[0_10px_28px_-6px_rgba(230,25,34,0.7)]"
                        : "bg-[#ef1c24]/[0.07] border-[#ef1c24]/30 text-[#ef1c24] group-hover:bg-[#e61922] group-hover:border-[#e61922] group-hover:text-white"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.65} />
                  </div>

                  {/* Phase Label */}
                  <span
                    className={`relative z-10 text-[11px] font-mono tracking-[0.18em] mb-2 transition-colors duration-300 ${
                      isActive ? "text-[#ff4d54]" : "text-gray-500 group-hover:text-[#ff4d54]"
                    }`}
                  >
                    {step.phase}
                  </span>

                  {/* Step Title */}
                  <h3 className="relative z-10 text-xl font-bold text-white tracking-tight mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="relative z-10 text-sm text-gray-300/85 group-hover:text-gray-200 leading-relaxed mb-6 flex-grow transition-colors duration-300">
                    {step.description}
                  </p>

                  {/* Micro Deliverable Tags */}
                  <div className="relative z-10 pt-4 border-t border-white/10 group-hover:border-white/20 flex flex-wrap gap-2 transition-colors duration-300">
                    {step.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-medium tracking-[0.12em] uppercase border px-2.5 py-1 transition-all duration-300 ${
                          isActive
                            ? "text-white bg-[#ef1c24]/15 border-[#ef1c24]/40"
                            : "text-gray-300 bg-white/[0.04] border-white/10 group-hover:text-white group-hover:bg-[#ef1c24]/15 group-hover:border-[#ef1c24]/40"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Active Red Accent Line */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#ef1c24] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Minimal Bottom Action Strip */}
        <Reveal variant="up" delay={200}>
          <div className="mt-10 lg:mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-gray-400">
              Ready to take your project from{" "}
              <span className="text-white font-medium">Concept</span> to{" "}
              <span className="text-white font-medium">Reality</span>?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-white hover:text-[#ef1c24] transition-colors group"
            >
              <span>Start Your Project</span>
              <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-[#ef1c24] group-hover:bg-[#e61922] group-hover:text-white flex items-center justify-center transition-all duration-200">
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
