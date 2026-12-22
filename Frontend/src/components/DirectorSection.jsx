import React from "react";
import { ArrowUpRight, Award, Compass, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import directorImg from "../assets/about/rajneesh.jpg";

export default function DirectorSection() {
  return (
    <section
      aria-label="Director's Message"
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
        className="pointer-events-none absolute top-1/3 left-[10%] w-[380px] h-[380px] rounded-full bg-[#e61922]/[0.07] blur-[130px]"
      />

      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Top Editorial Index Bar */}
        <Reveal variant="fade" duration={600}>
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-10 lg:mb-12">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#ef1c24]"
                aria-hidden="true"
              />
              <span className="text-gray-300 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase">
                Leadership
              </span>
            </div>
            <span className="text-xs font-mono tracking-[0.16em] text-white/35">
              05 / DIRECTOR&apos;S MESSAGE
            </span>
          </div>
        </Reveal>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-stretch">
          {/* Left: Portrait Card */}
          <div className="lg:col-span-5">
            <Reveal variant="scale" duration={800} className="h-full">
              <div className="group relative h-full min-h-[460px] lg:min-h-[540px] overflow-hidden border border-white/12 hover:border-[#ef1c24]/50 transition-colors duration-500 bg-[#121216]">
                {/* Portrait */}
                <img
                  src={directorImg}
                  alt="Ar. Rajnish Agarwal - Founder & Principal Architect"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />

                {/* Smooth Crimson Ambient Tint on Hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#e61922]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Corner Blueprint L-Ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-white/60 group-hover:border-[#ef1c24] group-hover:w-7 group-hover:h-7 transition-all duration-300"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-white/60 group-hover:border-[#ef1c24] group-hover:w-7 group-hover:h-7 transition-all duration-300"
                />

                {/* Experience Floating Pill */}
                <div className="absolute top-5 right-5 flex items-center gap-2 bg-black/55 backdrop-blur-md border border-white/15 px-3.5 py-1.5">
                  <Award size={14} className="text-[#ef1c24]" />
                  <span className="text-[11px] font-mono tracking-[0.12em] uppercase text-white">
                    26+ Years Exp.
                  </span>
                </div>

                {/* Bottom Identity Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#ff4d54] mb-1.5">
                    Founder &amp; Principal Architect
                  </p>
                  <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-white leading-tight mb-5">
                    AR. RAJNISH AGARWAL
                  </h3>

                  <Link
                    to="/about-ar-rajnish-agarwal"
                    className="inline-flex items-center gap-2.5 bg-[#e61922] hover:bg-[#cc151d] text-white text-xs font-semibold tracking-[0.12em] uppercase px-5 py-3 transition-all duration-200 group/btn"
                  >
                    <span>Full Profile</span>
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </Link>
                </div>

                {/* Bottom Hover Red Accent Bar */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ef1c24] group-hover:w-full transition-all duration-500"
                />
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Message + Animated Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <Reveal variant="up" delay={60}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08] mb-8">
                  Director&apos;s <span className="text-[#ef1c24]">Message</span>
                </h2>
              </Reveal>

              {/* Pull Quote */}
              <Reveal variant="up" delay={120}>
                <div className="relative pl-6 sm:pl-8 border-l-2 border-[#ef1c24] mb-10">
                  <svg
                    aria-hidden="true"
                    className="w-10 h-10 text-[#ef1c24]/25 mb-3"
                    fill="currentColor"
                    viewBox="0 0 32 32"
                  >
                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                  </svg>
                  <blockquote className="text-lg sm:text-xl lg:text-[1.35rem] text-gray-200 italic leading-relaxed font-light">
                    &ldquo;Architecture is not just about creating buildings;
                    it&apos;s about crafting experiences that transform lives
                    and communities. Our mission has always been to blend
                    innovation with functionality, creating spaces that inspire
                    and endure.&rdquo;
                  </blockquote>
                  <p className="mt-4 text-xs font-mono tracking-[0.16em] uppercase text-gray-500">
                    — Ar. Rajnish Agarwal, Lucknow
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Two Sculpted Glass Cards with Smooth Crimson Hover Overlay */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Reveal variant="up" delay={180} className="h-full">
                <div className="group relative h-full bg-white/[0.025] border border-white/10 hover:border-[#ef1c24]/50 p-6 xl:p-7 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#e61922]/25 via-[#e61922]/8 to-transparent opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500"
                  />
                  <div className="relative z-10">
                    <span className="w-11 h-11 rounded-lg border border-[#ef1c24]/30 bg-[#ef1c24]/[0.08] group-hover:bg-[#e61922] group-hover:border-[#e61922] text-[#ef1c24] group-hover:text-white flex items-center justify-center mb-5 transition-all duration-300">
                      <Compass size={20} strokeWidth={1.65} />
                    </span>
                    <h4 className="text-lg font-bold text-white mb-2.5 tracking-tight">
                      Our Approach
                    </h4>
                    <p className="text-sm text-gray-400 group-hover:text-gray-200 leading-relaxed transition-colors duration-300">
                      We begin each project by deeply understanding our
                      client&apos;s vision, the site&apos;s context, and the
                      community&apos;s needs — ensuring designs are striking,
                      functional, sustainable, and meaningful.
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ef1c24] group-hover:w-full transition-all duration-500"
                  />
                </div>
              </Reveal>

              <Reveal variant="up" delay={260} className="h-full">
                <div className="group relative h-full bg-white/[0.025] border border-white/10 hover:border-[#ef1c24]/50 p-6 xl:p-7 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#e61922]/25 via-[#e61922]/8 to-transparent opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500"
                  />
                  <div className="relative z-10">
                    <span className="w-11 h-11 rounded-lg border border-[#ef1c24]/30 bg-[#ef1c24]/[0.08] group-hover:bg-[#e61922] group-hover:border-[#e61922] text-[#ef1c24] group-hover:text-white flex items-center justify-center mb-5 transition-all duration-300">
                      <Handshake size={20} strokeWidth={1.65} />
                    </span>
                    <h4 className="text-lg font-bold text-white mb-2.5 tracking-tight">
                      Our Promise
                    </h4>
                    <p className="text-sm text-gray-400 group-hover:text-gray-200 leading-relaxed transition-colors duration-300">
                      With Agarwal &amp; Associates, you gain a dedicated
                      partner committed to bringing your architectural vision to
                      life with precision, passion, and professionalism.
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ef1c24] group-hover:w-full transition-all duration-500"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
