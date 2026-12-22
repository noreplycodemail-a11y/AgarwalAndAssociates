import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, MapPin, Building2, Users } from "lucide-react";
import Reveal from "./Reveal";

const STATS = [
  {
    index: "01",
    label: "FOUNDED",
    value: "1993",
    sub: "Over 3 Decades",
    icon: Calendar,
  },
  {
    index: "02",
    label: "HEADQUARTERS",
    value: "Lucknow",
    sub: "Uttar Pradesh, India",
    icon: MapPin,
  },
  {
    index: "03",
    label: "PROJECTS COMPLETED",
    value: "5k+",
    sub: "Delivered Pan-India",
    icon: Building2,
  },
  {
    index: "04",
    label: "TEAM MEMBERS",
    value: "27+",
    sub: "Architects & Engineers",
    icon: Users,
  },
];

const DISCIPLINES = [
  "Architecture",
  "Interior Design",
  "Urban Planning",
  "Engineering",
  "Project Management",
];

export default function AboutSection2() {
  return (
    <div className="bg-[#09090b]">
      <section
        aria-label="About Agarwal & Associates"
        className="relative bg-[#09090b] text-white pt-20 pb-16 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24 rounded-b-[2rem] sm:rounded-b-[2.75rem] lg:rounded-b-[3.5rem] border-b border-white/10 overflow-hidden"
      >
        {/* Subtle Background Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Ambient Subtle Crimson Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] w-[420px] h-[420px] rounded-full bg-[#e61922]/[0.07] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[5%] w-[360px] h-[360px] rounded-full bg-[#e61922]/[0.06] blur-[100px]"
        />

        {/* Oversized Subtle Ghost Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-8 right-10 select-none text-[110px] xl:text-[140px] font-bold tracking-[0.08em] leading-none text-white/[0.025]"
        >
          1993
        </div>

        <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* Top Editorial Index Bar */}
          <Reveal variant="fade" duration={600}>
            <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-12 lg:mb-16">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block w-8 h-[2px] bg-[#ef1c24]"
                  aria-hidden="true"
                />
                <span className="text-gray-300 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase">
                  Who We Are
                </span>
              </div>
              <span className="text-xs font-mono tracking-[0.16em] text-white/35">
                01 / ABOUT THE PRACTICE
              </span>
            </div>
          </Reveal>

          {/* Main Asymmetric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
            {/* Left Side: Editorial Statement */}
            <div className="lg:col-span-6 xl:col-span-7">
              <Reveal variant="up" delay={60}>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] xl:text-[3.35rem] font-bold leading-[1.1] tracking-[-0.025em] text-white mb-8">
                  We are transforming spaces through{" "}
                  <span className="text-[#ef1c24]">architectural</span>{" "}
                  innovation.
                </h2>
              </Reveal>

              <Reveal variant="up" delay={140}>
                <div className="border-l-2 border-[#ef1c24]/75 pl-5 sm:pl-6 max-w-2xl mb-10">
                  <p className="text-base sm:text-lg text-gray-300/90 leading-relaxed">
                    Agarwal &amp; Associates is a premier architecture, design,
                    and planning firm with projects across all major cities in
                    India. Every day we impact thousands of people&apos;s lives
                    with the spaces we create, which is why people are at the
                    center of everything we do. Designing for the human
                    experience is what allows us to tackle the toughest
                    challenges facing modern cities and shape a more sustainable
                    and inclusive future for India.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={220}>
                <div className="flex flex-wrap items-center gap-6">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2.5 bg-[#e61922] hover:bg-[#cc151d] text-white text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-all duration-200 group"
                  >
                    <span>Learn More About Us</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>

                  <span className="text-xs sm:text-[13px] tracking-wide text-gray-400">
                    Trusted across India since{" "}
                    <strong className="text-white font-semibold">1993</strong>
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right Side: Bespoke 2x2 Architectural Bento Ledger */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STATS.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <Reveal
                      key={stat.label}
                      variant="up"
                      delay={120 + idx * 80}
                      className="h-full"
                    >
                      <div className="group relative h-full bg-white/[0.03] border border-white/10 hover:border-[#ef1c24]/50 hover:bg-white/[0.055] p-6 sm:p-7 transition-all duration-300 backdrop-blur-sm overflow-hidden">
                        {/* Subtle Corner Architectural L-Ticks */}
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/25 group-hover:border-[#ef1c24] transition-colors"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/25 group-hover:border-[#ef1c24] transition-colors"
                        />

                        {/* Card Top Row */}
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-[11px] font-mono tracking-[0.16em] text-white/35 group-hover:text-[#ef1c24] transition-colors">
                            {stat.index}
                          </span>
                          <Icon
                            size={18}
                            strokeWidth={1.6}
                            className="text-gray-400 group-hover:text-white transition-colors"
                          />
                        </div>

                        {/* Stat Number */}
                        <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-none mb-2">
                          {stat.value}
                        </div>

                        {/* Labels */}
                        <p className="text-[11px] font-medium tracking-[0.14em] text-gray-300 uppercase">
                          {stat.label}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>

                        {/* Bottom Hover Red Accent Bar */}
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ef1c24] group-hover:w-full transition-all duration-300"
                        />
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Minimal Discipline Strip */}
          <Reveal variant="fade" delay={260}>
            <div className="mt-14 lg:mt-20 pt-7 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
              {DISCIPLINES.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-gray-400"
                >
                  {idx > 0 && (
                    <span
                      className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#ef1c24]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
