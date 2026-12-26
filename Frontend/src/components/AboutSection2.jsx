import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, MapPin, Building2, Compass } from "lucide-react";
import Reveal from "./Reveal";
// Agar aapka image .jpg ya .webp hai, to extension change kar lijiyega
import bgAbout from "../assets/banner/bg-about.webp";

const STATS = [
  {
    label: "FOUNDED",
    value: "1993",
    sub: "33+ Years Experience",
    icon: Calendar,
  },
  {
    label: "HEADQUARTERS",
    value: "Lucknow",
    sub: "Uttar Pradesh, India",
    icon: MapPin,
  },
  {
    label: "PROJECTS COMPLETED",
    value: "5k+",
    sub: "Delivered Pan-India",
    icon: Building2,
  },
  {
    label: "TEAM MEMBERS",
    value: "27+",
    sub: "Architects & Engineers",
    icon: Compass,
  },
];

function AboutReveal({
  controlled,
  children,
  className,
  ...props
}) {
  if (controlled) {
    return (
      <div
        data-about-reveal
        className={className}
      >
        {children}
      </div>
    );
  }

  return (
    <Reveal
      className={className}
      {...props}
    >
      {children}
    </Reveal>
  );
}

export default function AboutSection2({
  animatedByParent = false,
}) {
  return (
    <section
      aria-label="About Agarwal & Associates"
      className="relative overflow-hidden bg-[#F7F4EF] text-[#1C1917] py-12 md:py-16 lg:py-20"
      style={{
        backgroundImage: `url(${bgAbout})`,
        backgroundSize: "cover",
        backgroundPosition: "bottom center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8">
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">

    {/* ================= LEFT COLUMN ================= */}

    <div className="lg:col-span-6">

      {/* Eyebrow */}

      <AboutReveal
        controlled={animatedByParent}
        variant="fade"
        duration={600}
      >
        <div className="flex items-center gap-3 mb-6">
          <span
            className="inline-block w-6 h-[1.5px] bg-[#9E2A2B]"
            aria-hidden="true"
          />

          <span className="text-[#6B655E] text-xs font-medium tracking-[0.2em] uppercase">
            Who We Are
          </span>
        </div>
      </AboutReveal>

      {/* Heading */}

      <AboutReveal
        controlled={animatedByParent}
        variant="up"
        delay={60}
      >
        <h2
          className="text-4xl sm:text-5xl lg:text-[3.2rem] font-bold leading-[1.1] tracking-[-0.02em] text-[#1C1917] mb-7"
          style={{ fontFamily: '"Manrope", sans-serif' }}
        >
          We are transforming spaces through{" "}

          <span
            className="italic text-[#9E2A2B]"
            style={{
              fontFamily: '"Cormorant Garamond", serif',
            }}
          >
            architectural innovation.
          </span>
        </h2>
      </AboutReveal>

      {/* Description and Tagline */}

      <AboutReveal
        controlled={animatedByParent}
        variant="up"
        delay={140}
      >
        <p className="max-w-xl text-[15px] sm:text-base text-[#44403C] leading-relaxed mb-4">
          Agarwal &amp; Associates is a premier architecture,
          design, and planning firm with projects across all
          major cities in India. Every day we impact thousands
          of people&apos;s lives with the spaces we create,
          designing for the human experience while tackling
          the toughest challenges facing modern cities.
        </p>

        <p className="text-sm font-medium text-[#292524] mb-9">
          Designing for modern living and sustainable urban
          futures.
        </p>
      </AboutReveal>

      {/* CTA and Trust Text */}

      <AboutReveal
        controlled={animatedByParent}
        variant="up"
        delay={220}
      >
        <div className="flex flex-wrap items-center gap-6">

          <Link
            to="/about"
            className="inline-flex items-center gap-2.5 bg-[#B8292F] hover:bg-[#9E2A2B] text-white text-xs font-semibold tracking-[0.12em] uppercase px-6 py-3.5 rounded-md shadow-sm transition-colors duration-200 group"
          >
            <span>Learn More About Us</span>

            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>

          <div className="flex items-center gap-3 text-xs sm:text-[13px] text-[#57534E]">
            <span
              className="inline-block w-5 h-[1.5px] bg-[#9E2A2B]"
              aria-hidden="true"
            />

            <span>
              Trusted across India since{" "}
              <strong className="text-[#1C1917] font-semibold">
                1993
              </strong>
            </span>
          </div>

        </div>
      </AboutReveal>

    </div>

    {/* ================= RIGHT COLUMN ================= */}

    <div className="lg:col-span-6">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[480px]">

        {STATS.map((stat, idx) => {
          const Icon = stat.icon;

          return (
            <AboutReveal
              key={stat.label}
              controlled={animatedByParent}
              variant="up"
              delay={120 + idx * 80}
              className="h-full"
            >

              {/* Statistics Card */}

              <div className="group relative h-full bg-[#FAF8F5]/90 backdrop-blur-[2px] rounded-xl p-5 sm:p-6 text-center shadow-[0_8px_30px_rgba(28,25,23,0.05)] border border-[#1C1917]/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(28,25,23,0.08)]">

                {/* Top Left Corner */}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-[1.5px] border-l-[1.5px] border-[#9E2A2B]/80"
                />

                {/* Top Right Corner */}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-[1.5px] border-r-[1.5px] border-[#9E2A2B]/80"
                />

                {/* Bottom Left Corner */}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-[1.5px] border-l-[1.5px] border-[#9E2A2B]/80"
                />

                {/* Bottom Right Corner */}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-[1.5px] border-r-[1.5px] border-[#9E2A2B]/80"
                />

                {/* Card Content */}

                <div className="relative z-10 flex flex-col items-center">

                  {/* Icon */}

                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFECE6] text-[#78716C] transition-colors duration-200 group-hover:text-[#9E2A2B]">
                    <Icon size={18} strokeWidth={1.6} />
                  </div>

                  {/* Value */}

                  <div className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1C1917] leading-none">
                    {stat.value}
                  </div>

                  {/* Label */}

                  <p className="mt-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#44403C] uppercase">
                    {stat.label}
                  </p>

                  {/* Description */}

                  <p className="mt-1 text-xs text-[#78716C]">
                    {stat.sub}
                  </p>

                </div>

              </div>

            </AboutReveal>
          );
        })}

      </div>

    </div>

  </div>
</div>
    </section>
  );
}