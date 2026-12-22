import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import bg from "../assets/testimonial.webp";
import testimonials from "../Data/TestimonialData";
import Reveal from "./Reveal";

const AUTO_SLIDE_MS = 5500;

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
          idx < rating
            ? "text-[#ef1c24] fill-[#ef1c24]"
            : "text-white/20"
        }
      />
    ));

  if (!active) return null;

  return (
    <section
      aria-label="Client Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[#09090b] text-white py-16 md:py-20 lg:py-24 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Background Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.75) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-[8%] w-[380px] h-[380px] rounded-full bg-[#e61922]/[0.07] blur-[130px]"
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
                Client Voices
              </span>
            </div>
            <span className="text-xs font-mono tracking-[0.16em] text-white/35">
              07 / TESTIMONIALS
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 lg:mb-12">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
              Client <span className="text-[#ef1c24]">Testimonials</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed">
              Hear from homeowners, founders, and institutions who trusted us
              with their landmark spaces.
            </p>
          </Reveal>
        </div>

        {/* Main Animated Testimonial Card */}
        <Reveal variant="up" delay={140} duration={750}>
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative grid grid-cols-1 lg:grid-cols-12 border border-white/12 bg-white/[0.025] backdrop-blur-sm overflow-hidden shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle Corner Blueprint L-Ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-20 w-5 h-5 border-t border-l border-[#ef1c24]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 z-20 w-5 h-5 border-b border-r border-white/30"
            />

            {/* Left Architectural Visual & Client Profile */}
            <div className="relative lg:col-span-5 min-h-[280px] sm:min-h-[340px] lg:min-h-[430px] overflow-hidden bg-[#121216]">
              <img
                src={bg}
                alt="Architectural blueprint model background"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/45" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#e61922]/25 via-transparent to-transparent" />

              {/* Top Index Pill */}
              <div className="absolute top-6 left-6 text-xs font-mono tracking-[0.18em] text-white/90 bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1.5">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </div>

              {/* Client Identity */}
              <div
                key={`profile-${activeIndex}`}
                className="content-swap-enter relative z-10 h-full flex flex-col items-center justify-center text-center p-8"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#e61922] to-[#8a0e14] border-2 border-white/35 shadow-[0_14px_35px_rgba(230,25,34,0.45)] flex items-center justify-center text-2xl font-bold tracking-wider text-white mb-5">
                  {getInitials(active.name)}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {active.name}
                </h3>
                <p className="text-sm text-gray-300 mt-1 mb-3">
                  {active.position}
                </p>

                <div className="flex items-center gap-1">
                  {renderStars(active.rating)}
                </div>
              </div>
            </div>

            {/* Right Quote Stage */}
            <div className="relative lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 xl:p-14">
              {/* Oversized Faint Quote Watermark */}
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-8 w-24 h-24 text-white/[0.035]"
              />

              <div
                key={`quote-${activeIndex}`}
                className="content-swap-enter relative z-10"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#ef1c24]/35 bg-[#ef1c24]/[0.08] text-[#ef1c24] mb-6">
                  <Quote size={20} />
                </span>

                <blockquote className="text-lg sm:text-xl xl:text-[1.45rem] text-gray-100 italic leading-relaxed font-light max-w-2xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>

              {/* Bottom Meta & Navigation */}
              <div className="relative z-10 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#ff4d54]">
                    Featured Project
                  </p>
                  <p className="text-sm sm:text-base text-white font-medium mt-1">
                    {active.project}
                  </p>
                </div>

                {/* Crisp Prev / Next Controls */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={goToPrevious}
                    aria-label="Previous testimonial"
                    className="w-11 h-11 rounded-full border border-white/20 hover:border-[#ef1c24] hover:bg-[#e61922] text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next testimonial"
                    className="w-11 h-11 rounded-full border border-white/20 hover:border-[#ef1c24] hover:bg-[#e61922] text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              {/* Auto-Slide Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/[0.06] overflow-hidden">
                {!isPaused && (
                  <div
                    key={`progress-${activeIndex}`}
                    className="testimonial-progress-fill h-full w-full bg-gradient-to-r from-[#e61922] to-[#ff4d54]"
                  />
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Minimal Selector Dots */}
        <div className="flex items-center justify-center gap-2 mt-7">
          {testimonials.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial from ${item.name}`}
              className={`h-[3px] transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-10 bg-[#ef1c24]"
                  : "w-3 bg-white/20 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
