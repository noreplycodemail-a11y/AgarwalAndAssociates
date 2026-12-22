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
      className="relative bg-[#09090b] text-white py-16 md:py-20 lg:py-24 border-t border-white/[0.06] scroll-m-20 overflow-hidden"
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

      {/* Ambient Crimson Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-[8%] w-[420px] h-[420px] rounded-full bg-[#e61922]/[0.07] blur-[120px]"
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
                Our Disciplines
              </span>
            </div>
            <span className="text-xs font-mono tracking-[0.16em] text-white/35">
              03 / WHAT WE DO
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 lg:mb-12">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
              Our <span className="text-[#ef1c24]">Services</span>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed">
              Innovative design solutions across multiple disciplines — from
              concept blueprints to turnkey execution.
            </p>
          </Reveal>
        </div>

        {/* Desktop Interactive Expanding Architectural Blades */}
        <Reveal variant="up" delay={140} duration={800}>
          <div className="hidden lg:flex gap-3.5 h-[490px] xl:h-[520px]">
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
                  className={`group relative overflow-hidden border transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none ${
                    isActive
                      ? "flex-[3.6] border-[#ef1c24]/45"
                      : "flex-[0.72] border-white/10 hover:border-white/30"
                  }`}
                >
                  {/* Full-Height Photography */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "scale-100 opacity-100 grayscale-0"
                        : "scale-105 opacity-30 grayscale group-hover:opacity-45"
                    }`}
                  />

                  {/* Layered Cinematic Gradient Overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-black/95 via-black/55 to-black/20"
                        : "bg-gradient-to-b from-black/70 via-black/65 to-black/85"
                    }`}
                  />

                  {/* Active Corner Blueprint L-Ticks */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#ef1c24] transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-white/40 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Top Index Number */}
                  <div className="absolute top-6 inset-x-0 flex items-center justify-between px-6">
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] transition-colors ${
                        isActive ? "text-white" : "text-white/55"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isActive ? "bg-[#ef1c24]" : "bg-white/40"
                        }`}
                      />
                      {num}
                    </span>

                    {isActive && (
                      <Link
                        to={`/services/${service.id}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${service.title}`}
                        className="w-10 h-10 rounded-full border border-white/30 bg-black/40 backdrop-blur-md hover:bg-[#e61922] hover:border-[#e61922] text-white flex items-center justify-center transition-all duration-200"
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
                    className={`absolute inset-x-0 bottom-0 p-7 xl:p-9 transition-all duration-500 ${
                      isActive
                        ? "opacity-100 translate-y-0 delay-200"
                        : "opacity-0 translate-y-6 pointer-events-none"
                    }`}
                  >
                    <h3 className="text-2xl xl:text-[2rem] font-bold text-white leading-tight tracking-tight mb-2.5">
                      {service.title}
                    </h3>

                    <p className="text-sm xl:text-[15px] text-gray-300 max-w-lg leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Top 3 Service Capabilities */}
                    {Array.isArray(service.features) &&
                      service.features.length > 0 && (
                        <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-2 mb-6 max-w-xl">
                          {service.features.slice(0, 3).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2 text-xs xl:text-[13px] text-gray-200"
                            >
                              <Check
                                size={13}
                                className="text-[#ef1c24] shrink-0"
                              />
                              <span className="truncate">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                    <Link
                      to={`/services/${service.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2.5 bg-[#e61922] hover:bg-[#cc151d] text-white text-xs font-semibold tracking-[0.12em] uppercase px-6 py-3 transition-colors duration-200 group/btn"
                    >
                      <span>Explore Service</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      />
                    </Link>
                  </div>

                  {/* Bottom Active Red Accent Hairline */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[3px] bg-[#ef1c24] transition-transform duration-500 origin-left ${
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
                  className={`border transition-colors duration-300 overflow-hidden bg-white/[0.03] ${
                    isActive ? "border-[#ef1c24]/50" : "border-white/10"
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
                          isActive ? "text-[#ef1c24]" : "text-white/40"
                        }`}
                      >
                        {num}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-white truncate">
                        {service.title}
                      </h3>
                    </div>
                    <Plus
                      size={18}
                      className={`shrink-0 transition-transform duration-300 ${
                        isActive ? "rotate-45 text-[#ef1c24]" : "text-gray-400"
                      }`}
                    />
                  </button>

                  {isActive && (
                    <div className="px-5 pb-5">
                      <div className="relative aspect-[16/9] w-full overflow-hidden mb-4 border border-white/10">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        {service.shortDesc}
                      </p>
                      <Link
                        to={`/services/${service.id}`}
                        className="inline-flex items-center gap-2 bg-[#e61922] hover:bg-[#cc151d] text-white text-xs font-semibold tracking-[0.12em] uppercase px-5 py-2.5 transition-colors"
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
