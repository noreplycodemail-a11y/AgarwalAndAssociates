import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus, Check } from "lucide-react";
import ServiceData from "../Data/ServiceData";
import Reveal from "./Reveal";

export default function ServiceSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="services"
      aria-label="Our Services"
      className="relative bg-[#E8EAED] text-[#171717] py-10 md:py-11 lg:py-12 border-t border-[#C9CDD1] scroll-m-20 overflow-hidden"
    >
      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Top Editorial Index Bar */}
        <Reveal variant="fade" duration={600}>
          <div className="flex items-center justify-between border-b border-[#C9CDD1] pb-3 mb-5 lg:mb-6">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#C81018]"
                aria-hidden="true"
              />
              <span className="text-[#52565B] text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase">
                Our Disciplines
              </span>
            </div>
            <span className="text-xs font-mono tracking-[0.16em] text-[#52565B]">
              03 / WHAT WE DO
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 lg:mb-7">
          <Reveal variant="up" delay={60}>
            <h2
              style={{ fontFamily: "'Manrope', sans-serif" }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#171717] leading-[1.08]"
            >
              Our{" "}
              <span
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                className="italic font-medium text-[#C81018]"
              >
                Services
              </span>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <p className="text-[#52565B] text-sm sm:text-base max-w-md leading-relaxed">
              Innovative design solutions across multiple disciplines — from
              concept blueprints to turnkey execution.
            </p>
          </Reveal>
        </div>

        {/* Desktop Interactive Expanding Architectural Blades */}
        <Reveal variant="up" delay={140} duration={800}>
          <div className="hidden lg:flex gap-[14px] h-[440px]">
            {ServiceData.map((service, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  aria-expanded={isActive}
                  className={`group relative overflow-hidden rounded-[20px] border motion-safe:transition-[flex-grow,border-color] motion-safe:duration-[800ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none ${
                    isActive
                      ? "flex-[3.6] border-[#C81018]/60"
                      : "flex-[0.72] border-[#C9CDD1] hover:border-[#171717]/35"
                  }`}
                >
                  {/* Full-Height Photography */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className={`absolute inset-0 w-full h-full object-cover motion-safe:transition-all motion-safe:duration-[800ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-90 group-hover:scale-[1.03] group-hover:opacity-100"
                    }`}
                  />

                  {/* Layered Cinematic Gradient Overlay */}
                  <div
                    className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                        : "bg-gradient-to-b from-black/25 via-black/30 to-black/65"
                    }`}
                  />

                  {/* Active Corner Blueprint L-Ticks */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#C81018] motion-safe:transition-opacity motion-safe:duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-white/45 motion-safe:transition-opacity motion-safe:duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Top Index Number */}
                  <div className="absolute top-6 inset-x-0 flex items-center justify-between px-6">
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] transition-colors ${
                        isActive ? "text-white" : "text-white/85"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isActive ? "bg-[#C81018]" : "bg-white/70"
                        }`}
                      />
                      {num}
                    </span>

                    {isActive && (
                      <Link
                        to={`/services/${service.id}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${service.title}`}
                        className="w-10 h-10 rounded-full border border-white/35 bg-black/35 backdrop-blur-md hover:bg-[#C81018] hover:border-[#C81018] text-white flex items-center justify-center transition-all duration-200"
                      >
                        <ArrowUpRight size={18} />
                      </Link>
                    )}
                  </div>

                  {/* Collapsed Vertical Title + Expand Trigger */}
                  <div
                    className={`absolute inset-0 flex flex-col items-center justify-end pb-7 px-2 transition-opacity duration-300 ${
                      isActive
                        ? "opacity-0 pointer-events-none"
                        : "opacity-100 delay-150"
                    }`}
                  >
                    <h3 className="[writing-mode:vertical-rl] rotate-180 text-[15px] font-semibold tracking-[0.06em] text-gray-200 group-hover:text-white whitespace-nowrap mb-6 transition-colors">
                      {service.title}
                    </h3>
                    <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-[#ef1c24] group-hover:bg-[#ef1c24]/15 text-gray-300 group-hover:text-white flex items-center justify-center transition-all">
                      <Plus size={14} />
                    </span>
                  </div>

                  {/* Expanded Content Panel */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-6 xl:p-8 motion-safe:transition-all motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 translate-y-0 motion-safe:duration-500 motion-safe:delay-150"
                        : "opacity-0 translate-y-4 pointer-events-none motion-safe:duration-200"
                    }`}
                  >
                    <h3 className="text-2xl xl:text-[1.85rem] font-bold text-white leading-tight tracking-tight mb-2">
                      {service.title}
                    </h3>

                    <p className="text-sm xl:text-[15px] text-gray-200 max-w-lg leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Top 3 Service Capabilities */}
                    {Array.isArray(service.features) &&
                      service.features.length > 0 && (
                        <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-1.5 mb-5 max-w-xl">
                          {service.features.slice(0, 3).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2 text-xs xl:text-[13px] text-gray-100"
                            >
                              <Check
                                size={13}
                                className="text-[#C81018] shrink-0"
                              />
                              <span className="truncate">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                    <Link
                      to={`/services/${service.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2.5 bg-[#C81018] hover:bg-[#a80d14] text-white text-xs font-semibold tracking-[0.12em] uppercase px-6 py-2.5 rounded-full transition-colors duration-200 group/btn"
                    >
                      <span>Explore Service</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      />
                    </Link>
                  </div>

                  {/* Subtle Bottom Active Red Accent */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#C81018]/90 motion-safe:transition-transform motion-safe:duration-500 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile & Tablet Clean Interactive Accordion */}
        <div className="lg:hidden space-y-3">
          {ServiceData.map((service, idx) => {
            const isActive = idx === activeIndex;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <Reveal key={service.id} variant="up" delay={idx * 50}>
                <div
                  className={`rounded-[20px] border transition-colors duration-300 overflow-hidden bg-white/80 ${
                    isActive ? "border-[#C81018]/60" : "border-[#C9CDD1]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`text-xs font-mono tracking-[0.14em] ${
                          isActive ? "text-[#C81018]" : "text-[#52565B]"
                        }`}
                      >
                        {num}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-[#171717] truncate">
                        {service.title}
                      </h3>
                    </div>
                    <Plus
                      size={18}
                      className={`shrink-0 transition-transform duration-300 ${
                        isActive ? "rotate-45 text-[#C81018]" : "text-[#52565B]"
                      }`}
                    />
                  </button>

                  {isActive && (
                    <div className="px-5 pb-5">
                      <div className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden mb-4 border border-[#C9CDD1]">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-sm text-[#52565B] leading-relaxed mb-4">
                        {service.shortDesc}
                      </p>
                      <Link
                        to={`/services/${service.id}`}
                        className="inline-flex items-center gap-2 bg-[#C81018] hover:bg-[#a80d14] text-white text-xs font-semibold tracking-[0.12em] uppercase px-5 py-2.5 rounded-full transition-colors"
                      >
                        <span>Explore Service</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
