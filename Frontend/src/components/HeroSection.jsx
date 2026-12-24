import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Play, X } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "../assets/banner/hero-img.png";
gsap.registerPlugin(ScrollTrigger);

const HERO_VIDEO_URL =
  "https://res.cloudinary.com/diz0v7rws/video/upload/v1756900382/asuyempwma2hzyrrcwid.mp4";

export default function HeroSection() {
const [isVideoOpen, setIsVideoOpen] = useState(false);
const heroRef = useRef(null);
const heroImageRef = useRef(null);
const heroContentRef = useRef(null);

  useEffect(() => {
    if (!isVideoOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsVideoOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVideoOpen]);
  // ================= HERO EXIT ANIMATION =================

useLayoutEffect(() => {
  const hero = heroRef.current;
  const image = heroImageRef.current;
  const content = heroContentRef.current;

  if (!hero || !image || !content) return;

  const mm = gsap.matchMedia();

  mm.add(
    "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
          markers: false,
        },
      });

      // Background image parallax and subtle zoom
      timeline.fromTo(
        image,
        {
          scale: 1,
          yPercent: 0,
        },
        {
          scale: 1.08,
          yPercent: 15,
          duration: 1,
          ease: "none",
        },
        0
      );

      // Hero content exit animation
      timeline.fromTo(
        content,
        {
          y: 0,
          opacity: 1,
        },
        {
          y: -80,
          opacity: 0,
          duration: 0.65,
          ease: "none",
        },
        0.1
      );
    }
  );

  return () => mm.revert();
}, []);

  const stats = [
    { value: "500+", label: "Projects" },
    { value: "20+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
  ];

  return (
    <div>
      <section
        ref={heroRef}
        aria-label="Hero"
        className="relative w-full min-h-[100svh] bg-[#171717] overflow-hidden flex items-center"
      >
        {/* Static Full-Screen Architectural Background Image */}
        <img
          ref={heroImageRef}
          src={heroBg}
          alt="Modern architectural residence by Agarwal & Associates with warm lighting and landscaping"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-[65%_center] pointer-events-none select-none"
        />

        {/* Subtle Left-to-Right Gradient Overlay for Text Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/80 via-[#171717]/40 to-transparent pointer-events-none"
        />

        {/* Subtle Architectural Grid Lines Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />

        {/* Faint Architectural Blueprint Outline (Upper-Right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 240"
          fill="none"
          className="hidden md:block absolute top-24 right-[5%] w-[280px] lg:w-[340px] h-auto text-white/[0.12] pointer-events-none"
        >
          <rect x="24" y="36" width="210" height="140" stroke="currentColor" strokeWidth="1" />
          <rect x="64" y="16" width="190" height="120" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 4" />
          <line x1="24" y1="96" x2="234" y2="96" stroke="currentColor" strokeWidth="0.75" />
          <line x1="128" y1="36" x2="128" y2="176" stroke="currentColor" strokeWidth="0.75" />
          <path d="M234 176 L310 176 L310 72 L254 72" stroke="currentColor" strokeWidth="0.85" />
          <circle cx="128" cy="96" r="26" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
          <line x1="12" y1="176" x2="332" y2="176" stroke="currentColor" strokeWidth="0.75" />
        </svg>

        {/* Left-Aligned Hero Content */}
        <div
  ref={heroContentRef}
  className="relative z-10 w-full px-[6%] lg:px-[6.5%] pt-32 sm:pt-36 lg:pt-[148px] pb-12 lg:pb-14"
>
          <div className="max-w-[600px]">
            {/* Eyebrow Text */}
            <div
              className="hero-fade-up flex items-center gap-3.5 mb-6 lg:mb-7"
              style={{ animationDelay: "80ms" }}
            >
              <span
                className="inline-block w-8 h-[2px] bg-[#E51B23]"
                aria-hidden="true"
              />
              <span className="text-white text-xs sm:text-[13px] font-medium tracking-[0.24em] uppercase">
                DESIGN &middot; PLAN &middot; BUILD
              </span>
            </div>

            {/* 3-Line Main Heading */}
            <h1 className="text-[clamp(2.5rem,4.8vw,4.85rem)] leading-[1.08] tracking-[-0.025em]">
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span
                  className="hero-line-reveal block text-white font-bold"
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    animationDelay: "160ms",
                  }}
                >
                  Crafting
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span
                  className="hero-line-reveal block text-white font-bold"
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    animationDelay: "260ms",
                  }}
                >
                  Architectural
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em] pr-2">
                <span
                  className="hero-line-reveal block text-[#C81018] italic font-bold"
                  style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    animationDelay: "360ms",
                  }}
                >
                  Excellence.
                </span>
              </span>
            </h1>

            {/* Description */}
            <p
              className="hero-fade-up text-[#F7F6F2]/90 text-base sm:text-lg lg:text-[19px] leading-relaxed max-w-[500px] mt-5 lg:mt-6"
              style={{ animationDelay: "460ms" }}
            >
              We turn ideas into iconic structures, blending innovation with
              timeless design.
            </p>

            {/* Action Buttons */}
            <div
              className="hero-fade-up flex flex-wrap items-center gap-5 sm:gap-7 mt-6 lg:mt-7"
              style={{ animationDelay: "560ms" }}
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 bg-[#E51B23] hover:bg-[#C81018] text-white text-sm font-semibold tracking-wide px-6 py-3.5 rounded-[5px] transition-colors duration-200 group"
              >
                <span>Explore Our Projects</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="inline-flex items-center gap-3 text-white/95 hover:text-white text-sm font-medium tracking-wide group cursor-pointer transition-colors"
              >
                <span className="w-11 h-11 rounded-full border border-white/60 group-hover:border-white flex items-center justify-center transition-colors">
                  <Play size={14} className="fill-white text-white ml-0.5" />
                </span>
                <span>Watch Our Work</span>
              </button>
            </div>

            {/* Horizontal Statistics */}
            <div
              className="hero-fade-up mt-8 lg:mt-10 pt-6 border-t border-white/20 max-w-[500px]"
              style={{ animationDelay: "660ms" }}
            >
              <div className="grid grid-cols-3 divide-x divide-white/25">
                {stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={
                      idx === 0
                        ? "pr-4"
                        : idx === 1
                        ? "px-4 sm:px-6"
                        : "pl-4 sm:pl-6"
                    }
                  >
                    <div className="text-white font-semibold text-2xl sm:text-[28px] tracking-tight leading-none">
                      {stat.value}
                    </div>
                    <div className="text-white/75 text-[11px] sm:text-xs tracking-wide mt-1.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Showcase Modal */}
      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Agarwal & Associates Work Showcase Video"
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden bg-black border border-white/15 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 w-10 h-10 bg-black/75 hover:bg-[#E51B23] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <video
              src={HERO_VIDEO_URL}
              controls
              autoPlay
              playsInline
              className="w-full aspect-video object-cover bg-black"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </div>
  );
}
