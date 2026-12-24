import React from "react";
import { ArrowUpRight, Building2, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import directorImg from "../assets/about/rajneesh.jpg";
import projectBg from "../assets/project/iti-college.png";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

export default function DirectorSection() {
  return (
    <section
      aria-label="Director's Message"
      className="relative bg-[#F8F7F4] text-[#171717] py-12 md:py-16 lg:py-20 border-t border-[#D8D4CD]/80 overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Real Architectural Project Photo — Crisp & Clearly Visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={projectBg}
          alt=""
          className="w-full h-full object-cover object-[center_45%] opacity-[0.62] grayscale-[0.2] contrast-[1.08]"
        />
        {/* Light Balanced Ivory Wash — crisp building visibility + clean text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8F7F4]/60 via-[#F8F7F4]/18 to-[#F8F7F4]/62" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F4]/35 via-transparent to-[#F8F7F4]/50" />
      </div>

      {/* Subtle Light Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={GRID_STYLE}
      />

      <div className="relative z-10 container mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top Centered Eyebrow & Title */}
        <div className="text-center mb-12 lg:mb-14">
          <Reveal variant="fade" duration={600}>
            <div className="inline-flex items-center gap-3 mb-3">
              <span
                className="w-8 sm:w-10 h-[1.5px] bg-[#9E2A2B]"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#44403C]">
                A Note From Our Founder
              </span>
              <span
                className="w-8 sm:w-10 h-[1.5px] bg-[#9E2A2B]"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          <Reveal variant="up" delay={60}>
            <h2
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.02em] text-[#171717] leading-[1.08]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Director&apos;s{" "}
              <span className="italic font-bold text-[#9E1C22]">Message.</span>
            </h2>
          </Reveal>
        </div>

        {/* Centered 3-Column Founder Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: 26+ Years Stat */}
          <div className="lg:col-span-3 flex lg:justify-end justify-center order-2 lg:order-1">
            <Reveal variant="left" delay={120}>
              <div className="text-center lg:text-left">
                <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-[#8B1A1F] leading-none">
                  26+
                </div>
                <p className="mt-2.5 text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#292524] leading-snug">
                  Years Of
                  <br />
                  Experience
                </p>
                <span
                  aria-hidden="true"
                  className="inline-block w-11 h-[3px] bg-[#9E1C22] mt-4"
                />
              </div>
            </Reveal>
          </div>

          {/* Center Column: Arch Portrait + Overlapping Crimson Name Banner */}
          <div className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2">
            <Reveal variant="scale" delay={80} duration={800}>
              <Link
                to="/about-ar-rajnish-agarwal"
                className="group relative flex flex-col items-center"
              >
                {/* Warm Sand Circular Halo behind Portrait */}
                <div className="relative w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#ECE5DA] border border-[#D8D0C3] transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Clean Portrait Cut/Frame */}
                  <div className="relative w-[212px] h-[212px] sm:w-[258px] sm:h-[258px] rounded-full overflow-hidden border-[5px] border-[#F8F7F4] shadow-[0_18px_40px_-18px_rgba(28,25,23,0.28)]">
                    <img
                      src={directorImg}
                      alt="Ar. Rajnish Agarwal - Founder & Principal Architect"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                </div>

                {/* Overlapping Crimson Identity Ribbon */}
                <div className="relative z-10 -mt-9 bg-[#9E1C22] group-hover:bg-[#82151A] text-white px-7 sm:px-9 py-3 text-center shadow-[0_14px_30px_-10px_rgba(158,28,34,0.55)] transition-all duration-300 group-hover:-translate-y-0.5 min-w-[260px] sm:min-w-[300px]">
                  <h3 className="text-sm sm:text-base font-bold tracking-[0.06em] uppercase leading-tight">
                    AR. RAJNISH AGARWAL
                  </h3>
                  <p className="text-[10px] sm:text-[10.5px] font-medium tracking-[0.16em] uppercase text-white/85 mt-1">
                    Founder &amp; Principal Architect
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* Right Column: Quote */}
          <div className="lg:col-span-4 order-3">
            <Reveal variant="right" delay={160}>
              <div className="text-center lg:text-left max-w-md mx-auto lg:mx-0">
                <svg
                  aria-hidden="true"
                  className="w-8 h-8 text-[#9E1C22] mb-3 mx-auto lg:mx-0"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                >
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>

                <blockquote className="text-[15.5px] sm:text-[17px] text-[#1C1917] font-medium leading-[1.7] bg-[#F8F7F4]/65 backdrop-blur-[2px] p-4 sm:p-5 rounded-xl border border-[#D8D4CD]/60">
                  Architecture is not just about creating buildings; it&apos;s
                  about crafting experiences that transform lives and
                  communities. Our mission has always been to blend innovation
                  with functionality, creating spaces that inspire and endure.
                </blockquote>

                <Link
                  to="/about-ar-rajnish-agarwal"
                  className="inline-flex items-center gap-1.5 mt-5 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E1C22] hover:text-[#171717] transition-colors group"
                >
                  <span>Read Full Profile</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom 2-Column Pillars Divider Row */}
        <Reveal variant="up" delay={200}>
          <div className="mt-12 lg:mt-16 pt-8 border-t border-[#D8D4CD] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
            {/* Left: Our Approach */}
            <div className="flex items-center justify-center md:justify-start md:pr-10 md:border-r border-[#D8D4CD] gap-4 group">
              <span className="w-12 h-12 rounded-xl border border-[#9E1C22]/25 bg-white group-hover:bg-[#9E1C22] text-[#9E1C22] group-hover:text-white flex items-center justify-center shrink-0 shadow-sm transition-colors duration-300">
                <Building2 size={24} strokeWidth={1.6} />
              </span>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-[#171717] leading-snug">
                  Our Approach
                </h4>
                <p className="text-xs sm:text-sm text-[#62605B] mt-0.5">
                  Build with insight, design with purpose.
                </p>
              </div>
            </div>

            {/* Right: Our Promise */}
            <div className="flex items-center justify-center md:justify-start md:pl-12 gap-4 group">
              <span className="w-12 h-12 rounded-xl border border-[#9E1C22]/25 bg-white group-hover:bg-[#9E1C22] text-[#9E1C22] group-hover:text-white flex items-center justify-center shrink-0 shadow-sm transition-colors duration-300">
                <Handshake size={24} strokeWidth={1.6} />
              </span>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-[#171717] leading-snug">
                  Our Promise
                </h4>
                <p className="text-xs sm:text-sm text-[#62605B] mt-0.5">
                  Delivering timeless, meaningful spaces.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
