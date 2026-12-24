import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import bg from "../assets/testimonial.webp";
import testimonials from "../Data/TestimonialData";
import Reveal from "./Reveal";

const AUTO_SLIDE_MS = 5500;

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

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
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const total = testimonials.length;
  const active = testimonials[activeIndex];

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(interval);
  }, [isPaused, total, activeIndex]);

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? total - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === total - 1 ? 0 : current + 1));
  };

  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    if (touchStart - touchEnd > 75) goToNext();
    if (touchEnd - touchStart > 75) goToPrevious();
    setTouchStart(0);
    setTouchEnd(0);
  };

  const renderStars = (rating = 5) =>
    Array.from({ length: 5 }, (_, idx) => (
      <Star
        key={idx}
        size={15}
        className={
          idx < rating ? "text-[#E51B23] fill-[#E51B23]" : "text-white/30"
        }
      />
    ));

  if (!active) return null;

  return (
    <section
      aria-label="Client Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[#F8F7F4] text-[#171717] py-16 md:py-20 lg:py-24 border-t border-[#D8D4CD]/80 overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Subtle Light Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={GRID_STYLE}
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
                Client Voices
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
              07 / TESTIMONIALS
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 lg:mb-12">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#171717] leading-[1.08]">
              Client{" "}
              <span
                className="italic text-[#B6242B]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Testimonials.
              </span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="text-[#62605B] text-sm sm:text-base max-w-md leading-relaxed">
              Hear from homeowners, founders, and institutions who trusted us
              with their landmark spaces.
            </p>
          </Reveal>
        </div>

        {/* Main Light Editorial Testimonial Card */}
        <Reveal variant="up" delay={140} duration={750}>
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#D8D4CD] bg-white overflow-hidden shadow-[0_20px_55px_-26px_rgba(28,25,23,0.16)]"
          >
            {/* Corner Blueprint L-Ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-4 z-20 w-5 h-5 border-t-[1.5px] border-l-[1.5px] border-white/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 z-20 w-5 h-5 border-b-[1.5px] border-r-[1.5px] border-[#B6242B]/50"
            />

            {/* Left Architectural Visual & Client Profile */}
            <div className="relative lg:col-span-5 min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden bg-[#1C1917]">
              <img
                src={bg}
                alt="Architectural blueprint model background"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#B6242B]/25 via-transparent to-transparent" />

              {/* Top Index Pill */}
              <div className="absolute top-6 right-6 text-xs font-mono tracking-[0.18em] text-white/95 bg-black/45 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </div>

              {/* Client Identity */}
              <div
                key={`profile-${activeIndex}`}
                className="content-swap-enter relative z-10 h-full flex flex-col items-center justify-center text-center p-8"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#B6242B] to-[#7F1D1D] border-2 border-white/40 shadow-[0_14px_35px_rgba(182,36,43,0.45)] flex items-center justify-center text-2xl font-bold tracking-wider text-white mb-5">
                  {getInitials(active.name)}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {active.name}
                </h3>
                <p className="text-sm text-gray-200 mt-1 mb-3">
                  {active.position}
                </p>

                <div className="flex items-center gap-1">
                  {renderStars(active.rating)}
                </div>
              </div>
            </div>

            {/* Right Quote Stage */}
            <div className="relative lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 xl:p-14 bg-white">
              {/* Faint Quote Watermark */}
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-8 w-24 h-24 text-[#B6242B]/[0.06]"
              />

              <div
                key={`quote-${activeIndex}`}
                className="content-swap-enter relative z-10"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#EFECE6] text-[#B6242B] mb-6">
                  <Quote size={20} />
                </span>

                <blockquote className="text-lg sm:text-xl xl:text-[1.45rem] text-[#292524] italic leading-relaxed">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>

              {/* Bottom Meta & Navigation */}
              <div className="relative z-10 mt-10 pt-6 border-t border-[#E7E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <p className="text-[11px] font-mono font-semibold tracking-[0.18em] uppercase text-[#B6242B]">
                    Featured Project
                  </p>
                  <p className="text-sm sm:text-base text-[#171717] font-semibold mt-1">
                    {active.project}
                  </p>
                </div>

                {/* Crisp Prev / Next Controls */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={goToPrevious}
                    aria-label="Previous testimonial"
                    className="w-11 h-11 rounded-full border border-[#D8D4CD] bg-[#FAF8F5] hover:border-[#B6242B] hover:bg-[#B6242B] text-[#171717] hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next testimonial"
                    className="w-11 h-11 rounded-full border border-[#D8D4CD] bg-[#FAF8F5] hover:border-[#B6242B] hover:bg-[#B6242B] text-[#171717] hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              {/* Auto-Slide Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#EFECE6] overflow-hidden">
                {!isPaused && (
                  <div
                    key={`progress-${activeIndex}`}
                    className="testimonial-progress-fill h-full w-full bg-gradient-to-r from-[#B6242B] to-[#E51B23]"
                  />
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Minimal Selector Indicators */}
        <div className="flex items-center justify-center gap-2 mt-7">
          {testimonials.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial from ${item.name}`}
              className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-10 bg-[#B6242B]"
                  : "w-3 bg-[#D8D4CD] hover:bg-[#A8A29E]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
