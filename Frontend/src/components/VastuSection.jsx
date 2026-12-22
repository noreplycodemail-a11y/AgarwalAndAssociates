import React, { useId } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Map,
  Armchair,
  Compass,
  ClipboardList,
  Box,
} from "lucide-react";
import Reveal from "./Reveal";
import twilightVilla from "../assets/banner/services-twilight-villa.jpg";

const SERVICES = [
  {
    title: "Architecture Design",
    icon: Building2,
    path: "/services/architectural-consultant",
  },
  {
    title: "Urban Planning",
    icon: Map,
    path: "/services/urban-planning",
  },
  {
    title: "Interior Design",
    icon: Armchair,
    path: "/services/interior-design",
  },
  {
    title: "Consultancy",
    icon: Compass,
    path: "/services/engineering-services",
  },
  {
    title: "Project Management",
    icon: ClipboardList,
    path: "/services/project-management",
  },
  {
    title: "3D Visualization",
    icon: Box,
    path: "/services/architectural-consultant",
  },
];

export default function VastuSection() {
  const uid = useId().replace(/:/g, "");
  const clipId = `services-angled-clip-${uid}`;

  return (
    <section
      aria-label="Comprehensive Architectural Services"
      className="relative bg-[#09090b] text-white pt-10 pb-16 md:pt-12 md:pb-20 lg:pt-14 lg:pb-24 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Background Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Subtle Ambient Crimson Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[420px] h-[300px] rounded-full bg-[#e61922]/[0.08] blur-[120px]"
      />

      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Content & 2x3 Service Grid */}
          <div className="lg:col-span-6 xl:col-span-6">
            <Reveal variant="fade" duration={600}>
              <p className="text-[#ef1c24] text-sm sm:text-[15px] font-semibold tracking-wide mb-3">
                Expertise
              </p>
            </Reveal>

            <Reveal variant="up" delay={60}>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.35rem] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                Comprehensive
                <br />
                Architectural{" "}
                <span className="text-[#ef1c24]">Services</span>
              </h2>
            </Reveal>

            <Reveal variant="up" delay={120}>
              <p className="text-gray-300/90 text-base sm:text-[17px] leading-relaxed max-w-lg mt-5 mb-9">
                From concept to completion, we deliver innovative designs and
                engineering solutions.
              </p>
            </Reveal>

            {/* 2x3 Interactive Service Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 max-w-xl mb-10">
              {SERVICES.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <Reveal
                    key={service.title}
                    variant="up"
                    delay={140 + idx * 55}
                  >
                    <Link
                      to={service.path}
                      className="group flex items-center gap-3.5 py-1.5 transition-all duration-200 hover:translate-x-1"
                    >
                      <span className="w-10 h-10 rounded-lg border border-[#ef1c24]/30 bg-[#ef1c24]/[0.06] group-hover:bg-[#e61922] group-hover:border-[#e61922] flex items-center justify-center shrink-0 transition-all duration-200">
                        <Icon
                          size={19}
                          strokeWidth={1.7}
                          className="text-[#ef1c24] group-hover:text-white transition-colors"
                        />
                      </span>
                      <span className="text-[15px] font-medium text-gray-100 group-hover:text-white transition-colors">
                        {service.title}
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            {/* Outlined Pill CTA */}
            <Reveal variant="up" delay={300}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/40 hover:border-[#ef1c24] hover:bg-[#e61922] text-white text-sm font-medium px-7 py-3.5 transition-all duration-200 group"
              >
                <span>Explore Services</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>

          {/* Right Column: Angled Rounded Architectural Visual + Floating 500+ Badge */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <Reveal variant="scale" delay={140} duration={800}>
              <div className="relative mx-auto max-w-[680px]">
                {/* Desktop & Tablet Angled SVG Frame matching reference geometry */}
                <svg
                  viewBox="0 0 640 480"
                  className="w-full h-auto overflow-visible block"
                  role="img"
                  aria-label="Modern luxury architectural villa illuminated at twilight"
                >
                  <defs>
                    <clipPath id={clipId}>
                      <path d="M 192 22 L 548 22 Q 620 22 620 94 L 620 388 Q 620 450 558 450 L 92 450 Q 42 450 58 402 L 136 88 Q 148 22 192 22 Z" />
                    </clipPath>
                    <filter
                      id={`${clipId}-glow`}
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Clipped Twilight Architectural Villa Image */}
                  <image
                    href={twilightVilla}
                    x="0"
                    y="0"
                    width="640"
                    height="480"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath={`url(#${clipId})`}
                  />

                  {/* Subtle Edge Vignette Border */}
                  <path
                    d="M 192 22 L 548 22 Q 620 22 620 94 L 620 388 Q 620 450 558 450 L 92 450 Q 42 450 58 402 L 136 88 Q 148 22 192 22 Z"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                  />

                  {/* Signature Glowing Crimson Slant Accent Stroke (Bottom-Left) */}
                  <path
                    d="M 118 118 L 40 406 Q 30 444 68 454 L 128 468"
                    fill="none"
                    stroke="#ef1c24"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter={`url(#${clipId}-glow)`}
                  />
                </svg>

                {/* Floating 500+ Projects Done Glass Pill Badge */}
                <div className="absolute top-3 right-2 sm:top-7 sm:right-5 flex items-center gap-3.5 sm:gap-4 rounded-full bg-[#1a1d24]/82 backdrop-blur-md border border-white/15 pl-2 pr-5 sm:pr-7 py-2 shadow-[0_18px_45px_rgba(0,0,0,0.55)]">
                  <span className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#e61922] shadow-[0_8px_24px_rgba(230,25,34,0.55)] flex items-center justify-center shrink-0">
                    <Building2
                      size={22}
                      strokeWidth={1.75}
                      className="text-white sm:w-6 sm:h-6"
                    />
                  </span>
                  <div className="leading-tight">
                    <div className="text-white font-bold text-lg sm:text-2xl tracking-tight">
                      500+
                    </div>
                    <div className="text-gray-300 text-[11px] sm:text-xs font-medium mt-0.5 whitespace-nowrap">
                      Projects Done
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
