import React, { useState, useEffect } from "react";
import { Award, Compass, Clock, PenTool, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

const REASONS = [
  {
    id: 1,
    num: "01",
    icon: Compass,
    title: "Innovative Vision",
    tagline: "Beyond Conventional Boundaries",
    description:
      "We transform abstract concepts into groundbreaking architectural solutions that challenge conventional design paradigms and elevate everyday living.",
    quote:
      "Our innovative vision approach transforms how clients experience the architectural process — creating both iconic outcomes and memorable journeys.",
  },
  {
    id: 2,
    num: "02",
    icon: Award,
    title: "Award-Winning Designs",
    tagline: "Recognized Craftsmanship",
    description:
      "Our portfolio showcases acclaimed residential, institutional, and urban projects that set enduring benchmarks in architectural excellence across India.",
    quote:
      "Every structure is conceived to stand the test of time, blending structural integrity with unmistakable aesthetic presence.",
  },
  {
    id: 3,
    num: "03",
    icon: Clock,
    title: "Timely Delivery",
    tagline: "Disciplined Execution",
    description:
      "We understand the value of every milestone and consistently deliver precision documentation, approvals, and supervision within agreed timelines.",
    quote:
      "Transparent scheduling and proactive coordination keep every phase moving seamlessly from blueprint to handover.",
  },
  {
    id: 4,
    num: "04",
    icon: PenTool,
    title: "Attention to Detail",
    tagline: "Precision in Every Millimeter",
    description:
      "Every material junction, light aperture, and spatial proportion is meticulously drafted to ensure harmony between beauty and utility.",
    quote:
      "Great architecture lives in the smallest details — the joints, textures, and daylight that make a space feel effortless.",
  },
  {
    id: 5,
    num: "05",
    icon: Users,
    title: "Collaborative Approach",
    tagline: "Built Around People",
    description:
      "We foster lasting partnerships through open communication, iterative reviews, and a deeply human-centered design process.",
    quote:
      "Your vision guides every decision — we listen closely, advise honestly, and build together at every stage.",
  },
];

export default function WhyChooseUs() {
  const [activeId, setActiveId] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveId((prev) => (prev >= REASONS.length ? 1 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeReason = REASONS.find((r) => r.id === activeId) || REASONS[0];
  const ActiveIcon = activeReason.icon;

  return (
    <section
      aria-label="Why Choose Us"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[#F2EFEA] text-[#171717] py-16 md:py-20 lg:py-24 border-t border-[#D8D4CD]/80 overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Subtle Light Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={GRID_STYLE}
      />

      {/* Soft Ambient Warm Crimson Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-[10%] w-[420px] h-[340px] rounded-full bg-[#B6242B]/[0.05] blur-[120px]"
      />

      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Top Editorial Index Bar */}
        <Reveal variant="fade" duration={600}>
          <div className="flex items-center justify-between border-b border-[#D8D4CD] pb-3.5 mb-8 lg:mb-10">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#B6242B]"
                aria-hidden="true"
              />
              <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
                Our Advantage
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
              06 / WHY CHOOSE US
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#171717] leading-[1.08]">
              Why Choose{" "}
              <span
                className="italic text-[#B6242B]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Us.
              </span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="text-[#62605B] text-sm sm:text-base max-w-md leading-relaxed">
              Architectural excellence driven by vision, precision, and decades
              of trusted delivery.
            </p>
          </Reveal>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch">
          {/* Left Interactive Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {REASONS.map((reason, idx) => {
              const Icon = reason.icon;
              const isActive = reason.id === activeId;
              return (
                <Reveal key={reason.id} variant="up" delay={idx * 55}>
                  <button
                    type="button"
                    onClick={() => setActiveId(reason.id)}
                    onMouseEnter={() => setActiveId(reason.id)}
                    className={`group relative w-full flex items-center justify-between gap-4 p-4 sm:p-5 rounded-xl border text-left transition-all duration-300 overflow-hidden cursor-pointer ${
                      isActive
                        ? "bg-white border-[#B6242B]/50 shadow-[0_12px_30px_rgba(28,25,23,0.08)]"
                        : "bg-[#FAF8F5]/85 border-[#D8D4CD]/80 hover:bg-white hover:border-[#B6242B]/35"
                    }`}
                  >
                    {/* Subtle Crimson Slide Wash */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#B6242B]/[0.07] via-transparent to-transparent transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      }`}
                    />
                    {/* Active Left Hairline */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#B6242B] transition-transform duration-300 origin-top ${
                        isActive ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <div className="relative z-10 flex items-center gap-4 min-w-0">
                      <span
                        className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isActive
                            ? "bg-[#B6242B] border-[#B6242B] text-white shadow-sm"
                            : "bg-[#EFECE6] border-[#D8D4CD] text-[#62605B] group-hover:text-[#B6242B] group-hover:border-[#B6242B]/40"
                        }`}
                      >
                        <Icon size={19} strokeWidth={1.65} />
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`text-base sm:text-[17px] font-semibold truncate transition-colors ${
                            isActive
                              ? "text-[#171717]"
                              : "text-[#44403C] group-hover:text-[#171717]"
                          }`}
                        >
                          {reason.title}
                        </h3>
                        <p className="text-xs text-[#82796E] truncate mt-0.5">
                          {reason.tagline}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`relative z-10 text-xs font-mono tracking-[0.14em] shrink-0 transition-colors ${
                        isActive ? "text-[#B6242B] font-semibold" : "text-[#A8A29E]"
                      }`}
                    >
                      {reason.num}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Right Animated Feature Stage */}
          <div className="lg:col-span-7">
            <Reveal variant="scale" delay={120} className="h-full">
              <div className="relative h-full min-h-[380px] rounded-2xl flex flex-col justify-between p-8 sm:p-10 xl:p-12 border border-[#D8D4CD] bg-white shadow-[0_18px_45px_-22px_rgba(28,25,23,0.14)] overflow-hidden">
                {/* Ambient Corner Warm Tint */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#B6242B]/[0.06] blur-3xl"
                />
                {/* Corner Blueprint L-Ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-[1.5px] border-l-[1.5px] border-[#B6242B]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-[1.5px] border-r-[1.5px] border-[#B6242B]/50"
                />

                {/* Oversized Animated Ghost Number */}
                <span
                  key={`num-${activeReason.id}`}
                  aria-hidden="true"
                  className="content-swap-enter pointer-events-none select-none absolute top-4 right-7 text-[110px] sm:text-[140px] font-bold italic leading-none text-[#171717]/[0.04]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {activeReason.num}
                </span>

                <div
                  key={activeReason.id}
                  className="content-swap-enter relative z-10"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-12 h-12 rounded-xl bg-[#B6242B] text-white flex items-center justify-center shadow-sm">
                      <ActiveIcon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="text-[11px] font-mono font-semibold tracking-[0.18em] uppercase text-[#B6242B]">
                      {activeReason.tagline}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-[#171717] tracking-tight mb-4">
                    {activeReason.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-2xl mb-8">
                    {activeReason.description}
                  </p>

                  {/* Soft Ivory Quote Box */}
                  <div className="rounded-lg border-l-2 border-[#B6242B] bg-[#F8F7F4] border border-[#E7E3DC] p-5 sm:p-6">
                    <p className="text-sm sm:text-base text-[#292524] italic leading-relaxed">
                      &ldquo;{activeReason.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Bottom Stage Footer */}
                <div className="relative z-10 mt-8 pt-6 border-t border-[#E7E3DC] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {REASONS.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        aria-label={`Select ${r.title}`}
                        onClick={() => setActiveId(r.id)}
                        className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                          r.id === activeId
                            ? "w-8 bg-[#B6242B]"
                            : "w-3 bg-[#D8D4CD] hover:bg-[#A8A29E]"
                        }`}
                      />
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#B6242B] transition-colors group"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
