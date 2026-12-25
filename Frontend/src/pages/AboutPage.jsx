import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Target,
  Gem,
} from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import DirectorSection from "../components/DirectorSection";
import Reveal from "../components/Reveal";
import aboutImg from "../assets/project/b4.jpg";
import principlesImg from "../assets/banner/services-twilight-villa.jpg";
import statsBg from "../assets/banner/hero2-img.png";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

const PRINCIPLES = [
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To redefine architectural boundaries through timeless, human-centric design.",
  },
  {
    icon: Target,
    title: "Our Mission",
    desc: "To deliver context-driven, sustainable and functional spaces.",
  },
  {
    icon: Gem,
    title: "Our Values",
    desc: "Integrity, innovation, quality and long-term relationships.",
  },
];

const STATS = [
  { target: 27, suffix: "+", label: "Team Members", index: "01" },
  { target: 5, suffix: "k+", label: "Completed Projects", index: "02" },
  { target: 100, suffix: "%", label: "Client Satisfaction", index: "03" },
  { target: 18, suffix: "", label: "Awards", index: "04" },
];

function CountUp({ target, suffix = "" }) {
  const [value, setValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target);
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted, target]);

  useEffect(() => {
    if (!hasStarted) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted, target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function AboutUsPage() {
  return (
    <div
      className="bg-[#F9F7F3] text-[#171717]"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Keep Dark Breadcrumb Banner so transparent white floating header stays crisp */}
      <Breadcrumb
        title="About Agarwal & Associates"
        items={[{ name: "About", path: "/about" }]}
      />

      {/* 01 / WHO WE ARE — Minimal Editorial Split */}
      <section
        id="about"
        className="relative bg-[#F9F7F3] py-16 md:py-20 lg:py-24 overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          {/* Index Bar */}
          <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3.5 mb-12 lg:mb-16">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#9E1C22]"
                aria-hidden="true"
              />
              <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
                Who We Are
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
              01 / ABOUT US
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Story Column */}
            <div className="lg:col-span-6">
              <Reveal variant="up" delay={40}>
                <h2 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold tracking-[-0.025em] leading-[1.08] text-[#171717]">
                  A Legacy of Architectural{" "}
                  <span
                    className="italic font-bold text-[#9E1C22]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Excellence.
                  </span>
                </h2>

                <p className="text-[15px] sm:text-base text-[#57534E] leading-[1.82] mt-6 max-w-xl">
                  For over two decades, Agarwal &amp; Associates has been
                  shaping thoughtful residences, commercial landmarks, and
                  institutional campuses with a calm balance of innovative
                  design, technical precision, and sustainable practice.
                </p>

                <p className="text-[15px] text-[#78716C] leading-[1.8] mt-4 max-w-xl">
                  From first site study to final handover, our studio pairs
                  clarity in planning with deep respect for context, light, and
                  craftsmanship.
                </p>

                <div className="flex flex-wrap items-center gap-5 mt-9">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-[0_12px_24px_-8px_rgba(158,28,34,0.42)] transition-all duration-200 group"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>

                  <Link
                    to="/about/our-team"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#171717] hover:text-[#9E1C22] border-b border-[#171717] hover:border-[#9E1C22] pb-1 transition-colors group"
                  >
                    <span>Meet Our Team</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Framed Architectural Photo */}
            <div className="lg:col-span-6">
              <Reveal variant="up" delay={120}>
                <div className="relative pl-3 pt-3 sm:pl-4 sm:pt-4">
                  {/* Thick Crimson Top-Left Architectural L-Bracket */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 w-24 h-24 border-t-[4px] border-l-[4px] border-[#9E1C22]"
                  />

                  <div className="relative bg-white p-2.5 sm:p-3 rounded-xl border border-[#E5E0D8] shadow-[0_24px_60px_-28px_rgba(28,25,23,0.18)]">
                    <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#1C1917] group">
                      <img
                        src={aboutImg}
                        alt="Agarwal & Associates architectural design studio"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>

                    {/* Subtle Corner Experience Tag */}
                    <div className="absolute -bottom-5 left-6 sm:left-8 bg-white border border-[#E5E0D8] rounded-xl px-5 py-3.5 shadow-[0_14px_30px_-16px_rgba(28,25,23,0.22)] flex items-center gap-3.5">
                      <span
                        className="text-3xl sm:text-4xl font-bold text-[#9E1C22] leading-none"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        26+
                      </span>
                      <div className="border-l border-[#E5E0D8] pl-3.5 leading-tight">
                        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#171717]">
                          Years
                        </p>
                        <p className="text-[11px] text-[#78716C]">
                          Of Trusted Practice
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / OUR PRINCIPLES — Split Visual with Diagonal Architectural Photo & Icons */}
      <section className="relative bg-[#FAF8F4] border-y border-[#E5E0D8] overflow-hidden">
        <div className="w-full max-w-[1480px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Heading + Subtle Wireframe Sketch + Diagonal Sliced Photo */}
          <div className="lg:col-span-6 relative flex flex-col justify-center bg-[#FAF8F4] sm:min-h-[420px] lg:min-h-[470px]">
            {/* Faint Perspective Architectural Wireframe Sketch (Bottom-Left) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 170"
              fill="none"
              className="pointer-events-none select-none hidden sm:block absolute bottom-0 left-0 w-[62%] max-w-[340px] text-[#B8B0A4]/35"
            >
              <path d="M0 95L135 55L290 88V170H0V95Z" stroke="currentColor" strokeWidth="1" />
              <path d="M135 55V170M25 88V170M58 78V170M95 67V170M175 64V170M218 73V170M258 81V170" stroke="currentColor" strokeWidth="0.75" />
              <path d="M0 120L135 88L290 112M0 146L135 124L290 140" stroke="currentColor" strokeWidth="0.75" />
              <path d="M40 83L135 18L235 76" stroke="currentColor" strokeWidth="0.8" />
            </svg>

            {/* Left Editorial Copy */}
            <div className="relative z-10 px-5 sm:px-10 lg:px-12 xl:px-16 py-12 sm:py-16 max-w-[380px]">
              <Reveal variant="up" delay={40}>
                <div className="flex items-center gap-2.5 mb-4">
                  <span
                    className="inline-block w-4 h-[6px] rounded-[1px] bg-[#9E1C22]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#171717]">
                    Our Principles
                  </span>
                </div>

                <h2
                  className="text-4xl sm:text-5xl xl:text-[3.35rem] font-bold tracking-[-0.02em] leading-[1.03]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  <span className="block text-[#171717]">Principles That</span>
                  <span className="block italic text-[#9E1C22]">Guide Us.</span>
                </h2>

                <p className="text-sm sm:text-[15px] text-[#57534E] leading-[1.7] mt-4 max-w-[270px]">
                  Built on clarity, craft, and responsibility across every stage
                  of design and execution.
                </p>
              </Reveal>
            </div>

            {/* Diagonal Sliced Modern Architectural Photo (Tablet/Desktop) */}
            <div
              className="hidden sm:block absolute inset-y-0 right-0 w-[52%] lg:w-[54%] overflow-hidden group"
              style={{ clipPath: "polygon(38% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
            >
              <img
                src={principlesImg}
                alt="Contemporary architectural villa"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-transparent" />
            </div>

            {/* Clean Mobile Image Strip */}
            <div className="sm:hidden px-5 pb-8">
              <div className="rounded-xl overflow-hidden aspect-[16/10] shadow-sm">
                <img
                  src={principlesImg}
                  alt="Contemporary architectural villa"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Stacked Vision / Mission / Values Icon Rows */}
          <div className="lg:col-span-6 bg-[#FAF8F4] lg:border-l border-[#E5E0D8] flex items-center">
            <div className="w-full px-5 sm:px-10 lg:px-12 xl:px-16 py-8 sm:py-12 divide-y divide-[#E5E0D8]">
              {PRINCIPLES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    key={item.title}
                    variant="up"
                    delay={idx * 90}
                    duration={650}
                  >
                    <div className="group py-7 first:pt-2 last:pb-2 flex items-start sm:items-center gap-5 sm:gap-6 transition-all duration-300">
                      <span className="w-14 h-14 sm:w-[62px] sm:h-[62px] rounded-2xl bg-[#F4EBEB] text-[#9E1C22] group-hover:bg-[#9E1C22] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_6px_18px_-10px_rgba(158,28,34,0.28)]">
                        <Icon size={26} strokeWidth={1.6} />
                      </span>

                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-[1.25rem] font-bold text-[#171717] group-hover:text-[#9E1C22] tracking-[-0.015em] transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed mt-1 max-w-md">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / STUDIO IN NUMBERS — Fixed Parallax Background + Clean Manrope Counter Strip */}
      <section
        className="relative py-20 md:py-24 lg:py-28 border-t border-[#E5E0D8] bg-cover bg-center md:bg-fixed overflow-hidden"
        style={{ backgroundImage: `url(${statsBg})` }}
      >
        {/* Dark Architectural Scrim for Crisp Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/58 to-black/75"
        />

        <div className="relative z-10 container mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal variant="up" delay={50}>
            <div className="bg-black/30 backdrop-blur-md rounded-2xl border border-white/20 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] overflow-hidden">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
                {STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`p-7 sm:p-10 lg:p-12 text-center group transition-colors duration-300 hover:bg-white/10 ${
                      idx % 2 === 1 ? "border-l border-white/15 lg:border-l-0" : ""
                    }`}
                  >
                    <p className="text-[11px] font-mono tracking-[0.2em] text-[#FF5A61] mb-3">
                      {stat.index}
                    </p>
                    <p className="text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold tracking-tight tabular-nums text-white leading-none mb-3">
                      <CountUp target={stat.target} suffix={stat.suffix} />
                    </p>
                    <span
                      aria-hidden="true"
                      className="block w-8 h-[2px] bg-[#E51B23] mx-auto mb-3 transition-all duration-300 group-hover:w-12"
                    />
                    <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.16em] text-white/85">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 / DIRECTOR'S MESSAGE — Full-Bleed matching Home Page */}
      <DirectorSection />

      {/* Minimal Architectural Closing CTA */}
      <section className="relative bg-[#F2EFEA] py-14 sm:py-16 border-t border-[#E5E0D8]">
        <div className="container mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-2">
                Start A Conversation
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#171717]">
                Ready to design something{" "}
                <span
                  className="italic font-bold text-[#9E1C22]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  timeless?
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-[0_12px_24px_-8px_rgba(158,28,34,0.4)] transition-all duration-200 group"
              >
                <span>Contact Our Studio</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D8D3C9] bg-white hover:border-[#171717] text-[#171717] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>View Portfolio</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
