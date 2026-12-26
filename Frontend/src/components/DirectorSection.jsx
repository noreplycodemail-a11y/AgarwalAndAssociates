import React from "react";
import { ArrowUpRight, Layers, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import directorImg from "../assets/about/rajneesh.jpg";
import projectBg from "../assets/project/iti-college.png";

export default function DirectorSection() {
  return (
    <section
      aria-label="Director's Message"
      className="relative bg-[#F9F7F3] text-[#171717] py-16 md:py-20 lg:py-24 border-t border-[#E5E0D8] overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Subtle Architectural Building Accent Anchored on the Far Left Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-0 bottom-0 top-10 w-[26%] overflow-hidden"
      >
        <img
          src={projectBg}
          alt=""
          className="w-full h-full object-cover object-left grayscale contrast-[1.06] opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F7F3]/15 via-[#F9F7F3]/60 to-[#F9F7F3]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F9F7F3] via-transparent to-[#F9F7F3]/90" />
      </div>

      <div className="relative z-10 container mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-stretch">
          {/* LEFT: Signature Architectural Frame + Portrait + 33+ Stat */}
          <div className="lg:col-span-6 flex items-stretch">
            <Reveal variant="left" duration={800} className="w-full flex">
              <div className="relative w-full mx-auto max-w-[460px] flex flex-col justify-center pt-5 pb-7 sm:pl-6">
                {/* Outer Architectural Thick Crimson Top-Left L-Bracket */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute top-0 left-0 w-24 h-24 border-t-[4px] border-l-[4px] border-[#9E1C22]"
                />
                {/* Vertical Right-Side Crimson Hairline Accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute right-0 top-[30%] bottom-10 w-[2px] bg-[#9E1C22]"
                />

                {/* Full-Width White Frame Containing Portrait + Floating 33+ Badge (Zero Empty Space) */}
                <div className="relative flex-1 flex bg-white p-3 sm:p-3.5 shadow-[0_22px_55px_-28px_rgba(28,25,23,0.22)] border border-[#E7E2D9]">
                  <Link
                    to="/about-ar-rajnish-agarwal"
                    className="group relative w-full min-h-[340px] sm:min-h-[400px] lg:min-h-full overflow-hidden bg-[#EAE5DC] block"
                  >
                    <img
                      src={directorImg}
                      alt="Ar. Rajnish Agarwal - Founder & Principal Architect"
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                    />
                  </Link>

                  {/* Floating Crisp Architectural 33+ Experience Badge (Top-Right) */}
                  <div className="absolute -top-4 -right-3 sm:-right-5 z-20 bg-white border border-[#E5E0D8] px-4 sm:px-5 py-3 shadow-[0_14px_30px_-14px_rgba(28,25,23,0.22)] flex items-center gap-3">
                    <span className="text-2xl sm:text-[2.1rem] font-extrabold tracking-tight text-[#8B1A1F] leading-none">
                      33+
                    </span>
                    <div className="border-l border-[#E5E0D8] pl-3 leading-tight">
                      <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#171717]">
                        Years
                      </p>
                      <p className="text-[9.5px] sm:text-[10px] font-medium tracking-[0.1em] uppercase text-[#78716C]">
                        Experience
                      </p>
                    </div>
                  </div>
                </div>

                {/* Overlapping Angled Crimson Nameplate Ribbon */}
                <Link
                  to="/about-ar-rajnish-agarwal"
                  className="group absolute bottom-0 left-4 sm:left-10 z-20 inline-flex flex-col bg-[#9E1C22] hover:bg-[#82151A] text-white px-7 sm:px-9 py-3 sm:py-3.5 shadow-[0_14px_30px_-10px_rgba(158,28,34,0.6)] transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%)",
                  }}
                >
                  <span className="text-sm sm:text-base font-bold tracking-[0.06em] uppercase leading-tight pl-2">
                    AR. RAJNISH AGARWAL
                  </span>
                  <span className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.16em] uppercase text-white/85 mt-1 pl-2">
                    Founder &amp; Principal Architect
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Editorial Title + Quote + Two Pillars */}
          <div className="lg:col-span-6 lg:border-l lg:border-[#D8D3C9] lg:pl-12 xl:pl-14 flex flex-col justify-between py-2">
            <Reveal variant="up" delay={60}>
              <h2 className="leading-[0.98] mb-7">
                <span className="block text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-[0.06em] uppercase text-[#171717]">
                  Director&apos;s
                </span>
                <span
                  className="block text-5xl sm:text-6xl lg:text-[4rem] italic font-bold text-[#9E1C22] mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Message.
                </span>
              </h2>
            </Reveal>

            {/* Quote Block */}
            <Reveal variant="up" delay={140}>
              <div className="mb-10">
                <svg
                  aria-hidden="true"
                  className="w-7 h-7 text-[#9E1C22] mb-2.5"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                >
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>

                <blockquote className="pl-5 border-l-[1.5px] border-[#9E1C22]/55 text-[15.5px] sm:text-[17px] text-[#292524] leading-[1.72] max-w-lg">
                  Architecture is not just about creating buildings; it&apos;s
                  about crafting experiences that transform lives and
                  communities. Our mission has always been to blend innovation
                  with functionality, creating spaces that inspire and endure.
                </blockquote>
              </div>
            </Reveal>

            {/* Two Minimal Pillars */}
            <Reveal variant="up" delay={200}>
              <div className="pt-7 border-t border-[#DFD9CF] grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-0">
                <div className="sm:pr-7 sm:border-r border-[#D8D3C9] group">
                  <Layers
                    size={26}
                    strokeWidth={1.65}
                    className="text-[#9E1C22] mb-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <h3 className="text-base sm:text-lg font-bold text-[#171717] mb-1">
                    Our Approach
                  </h3>
                  <p className="text-xs sm:text-sm text-[#62605B] leading-relaxed">
                    Thoughtful, context-driven design for lasting impact.
                  </p>
                </div>

                <div className="sm:pl-7 group">
                  <ShieldCheck
                    size={26}
                    strokeWidth={1.65}
                    className="text-[#9E1C22] mb-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <h3 className="text-base sm:text-lg font-bold text-[#171717] mb-1">
                    Our Promise
                  </h3>
                  <p className="text-xs sm:text-sm text-[#62605B] leading-relaxed">
                    Quality, transparency and long-term commitment.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Subtle Profile Link */}
            <Reveal variant="fade" delay={260}>
              <Link
                to="/about-ar-rajnish-agarwal"
                className="inline-flex items-center gap-1.5 mt-8 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E1C22] hover:text-[#171717] transition-colors group"
              >
                <span>Read Full Profile</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
