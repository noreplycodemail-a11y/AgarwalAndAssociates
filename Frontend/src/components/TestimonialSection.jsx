import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Building2,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import testimonials from "../Data/TestimonialData";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const AUTO_SLIDE_MS = 6000;

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || "")
    .join("");
}

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const giantQuoteRef = useRef(null);
  const ruleRef = useRef(null);

  const total = testimonials.length;
  const active = testimonials[activeIndex];

  // Calm auto-advance when not hovered
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, total, activeIndex]);

  // Subtle scroll-linked parallax accent on the section
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          if (giantQuoteRef.current) {
            gsap.fromTo(
              giantQuoteRef.current,
              { y: 36 },
              {
                y: -36,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              }
            );
          }

          if (ruleRef.current) {
            gsap.fromTo(
              ruleRef.current,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: 1.0,
                ease: "power3.inOut",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  if (!active) return null;

  const goPrev = () =>
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  const goNext = () =>
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));

  const rating = Number(active.rating) || 5;

  return (
    <section
      ref={sectionRef}
      aria-label="Client Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[#F9F7F3] text-[#171717] py-16 md:py-20 lg:py-24 border-t border-[#E5E0D8] overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Oversized Delicate Scroll-Parallax Quote Mark Watermark */}
      <div
        ref={giantQuoteRef}
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute top-12 right-[10%] text-[220px] xl:text-[260px] leading-none font-bold text-[#9E1C22]/[0.045]"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        &ldquo;
      </div>

      <div className="relative z-10 container mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Index Bar */}
        <div className="flex items-center justify-between pb-3.5">
          <div className="flex items-center gap-3">
            <span
              className="inline-block w-8 h-[2px] bg-[#9E1C22]"
              aria-hidden="true"
            />
            <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
              Client Voices
            </span>
          </div>
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
            07 / TESTIMONIALS
          </span>
        </div>

        {/* Animated Scroll Divider Line */}
        <div ref={ruleRef} className="h-px w-full bg-[#D8D3C9] mb-10 lg:mb-12" />

        {/* Section Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <Reveal variant="up" delay={50}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-[#171717] leading-[1.08]">
              Trusted by{" "}
              <span
                className="italic font-bold text-[#9E1C22]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Discerning Clients.
              </span>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={110}>
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#171717]">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className="text-[#9E1C22] fill-[#9E1C22]"
                    />
                  ))}
                </div>
                <span className="text-[#62605B] font-medium">
                  {total} Verified Reviews
                </span>
              </div>

              <Link
                to="/testimonials"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#9E1C22] hover:text-[#171717] transition-colors group"
              >
                <span>View All</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Main Editorial Stage + Interactive Client Roster */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LEFT: Spacious Focal Quote Stage */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <Reveal variant="up" delay={120} className="h-full flex flex-col justify-between">
              <div className="relative bg-white border border-[#E5E0D8] rounded-2xl p-7 sm:p-10 xl:p-12 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.14)] flex-1 flex flex-col justify-between overflow-hidden">
                {/* Corner Architectural L-Ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-[2px] border-l-[2px] border-[#9E1C22]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-[1.5px] border-r-[1.5px] border-[#D8D3C9]"
                />

                {/* Animated Quote Content */}
                <div
                  key={`stage-${activeIndex}`}
                  className="content-swap-enter relative z-10"
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className="text-5xl sm:text-6xl italic font-bold text-[#9E1C22]/25 leading-none"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, idx) => (
                        <Star
                          key={idx}
                          size={15}
                          className={
                            idx < rating
                              ? "text-[#9E1C22] fill-[#9E1C22]"
                              : "text-[#D8D3C9]"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote
                    className="text-xl sm:text-2xl xl:text-[1.75rem] text-[#1C1917] leading-[1.48] font-medium mb-8"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Bottom Signature & Navigation */}
                <div className="relative z-10 pt-6 border-t border-[#ECE7DF] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div
                    key={`author-${activeIndex}`}
                    className="content-swap-enter flex items-center gap-3.5 min-w-0"
                  >
                    <span className="w-12 h-12 rounded-full bg-[#9E1C22] text-white text-sm font-bold tracking-wider flex items-center justify-center shrink-0 shadow-sm">
                      {getInitials(active.name)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#171717] leading-tight truncate">
                        {active.name}
                      </h3>
                      <p className="text-xs text-[#78716C] mt-0.5 truncate">
                        {active.position}
                      </p>
                      {active.project && (
                        <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9E1C22] mt-1 truncate">
                          <Building2 size={11} className="shrink-0" />
                          <span className="truncate">{active.project}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Minimal Circular Arrows + Counter */}
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono tracking-wider text-[#82796E]">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous testimonial"
                      className="w-10 h-10 rounded-full border border-[#D8D3C9] bg-[#FAF8F5] hover:bg-[#171717] hover:border-[#171717] hover:text-white text-[#171717] flex items-center justify-center transition-all duration-200 cursor-pointer"
                    >
                      <ChevronLeft size={17} />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next testimonial"
                      className="w-10 h-10 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm"
                    >
                      <ChevronRight size={17} />
                    </button>
                  </div>
                </div>

                {/* Auto-Cycle Bottom Hairline Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#EFECE6] overflow-hidden">
                  {!isPaused && (
                    <div
                      key={`bar-${activeIndex}`}
                      className="h-full w-full bg-[#9E1C22] origin-left"
                      style={{
                        animation: `slideProgress ${AUTO_SLIDE_MS}ms linear forwards`,
                      }}
                    />
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Interactive Client Hairline Directory */}
          <div className="lg:col-span-4 flex flex-col">
            <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#82796E] mb-3">
              Select Client Story
            </p>
            <div className="flex-1 max-h-[380px] overflow-y-auto pr-1 space-y-1 [scrollbar-width:thin]">
              {testimonials.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`${item.name}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`group relative w-full flex items-center justify-between gap-3 py-3.5 px-4 text-left border-b border-[#E5E0D8] transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-white pl-5"
                        : "hover:bg-white/60 hover:pl-5"
                    }`}
                  >
                    {/* Active Crimson Left Indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#9E1C22] transition-transform duration-300 origin-top ${
                        isActive ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-[11px] font-mono shrink-0 transition-colors ${
                          isActive
                            ? "text-[#9E1C22] font-semibold"
                            : "text-[#A8A29E] group-hover:text-[#57534E]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate transition-colors ${
                            isActive
                              ? "text-[#171717]"
                              : "text-[#57534E] group-hover:text-[#171717]"
                          }`}
                        >
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#82796E] truncate">
                          {item.position}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={14}
                      className={`shrink-0 transition-all ${
                        isActive
                          ? "text-[#9E1C22] opacity-100"
                          : "text-[#A8A29E] opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
