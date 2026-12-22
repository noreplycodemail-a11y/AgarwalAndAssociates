import React, { useState, useEffect } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "../assets/banner/hero-dark-model.jpg";

const HERO_VIDEO_URL =
  "https://res.cloudinary.com/diz0v7rws/video/upload/v1756900382/asuyempwma2hzyrrcwid.mp4";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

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

  const stats = [
    { value: "500+", label: "Projects" },
    { value: "20+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
  ];

  return (
    <div className="bg-[#09090b]">
      <section
        aria-label="Hero"
        className="relative w-full h-[100svh] min-h-[600px] max-h-[960px] bg-[#0a0a0b] rounded-b-[2rem] sm:rounded-b-[2.75rem] lg:rounded-b-[3.5rem] border-b border-white/10 overflow-hidden flex items-center"
      >
        {/* Background Visual Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={heroBg}
            alt="Luxury modern two-story architectural villa scale model with warm interior lighting"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[72%_center] lg:object-[66%_center]"
          />
          {/* Clean Left Gradient for Crisp Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090a] via-[#09090a]/75 md:via-[#09090a]/55 to-transparent w-full lg:w-[68%]" />
          {/* Subtle Top & Bottom Vignettes */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/65 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 to-transparent" />
        </div>

        {/* Minimal Hero Content */}
        <div className="relative z-10 w-full pt-20 pb-8">
          <div className="container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div
              className={`max-w-[660px] transition-all duration-700 ease-out transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              {/* Minimal Eyebrow */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="inline-block w-8 h-[2px] bg-[#ef1c24]"
                  aria-hidden="true"
                />
                <span className="text-gray-300 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase">
                  Design &bull; Plan &bull; Build
                </span>
              </div>

              {/* Clean 2-Line Headline */}
              <h1 className="text-[2.4rem] sm:text-5xl lg:text-[3.35rem] xl:text-[3.9rem] font-bold leading-[1.08] tracking-[-0.025em]">
                <span className="block text-white lg:whitespace-nowrap">
                  Crafting Architectural
                </span>
                <span className="block text-[#ef1c24] mt-1">Excellence</span>
              </h1>

              {/* Short Subtitle */}
              <p className="text-gray-300/95 text-[15px] sm:text-base lg:text-[17px] leading-relaxed max-w-[430px] mt-5">
                We turn ideas into iconic structures, blending innovation with
                timeless design.
              </p>

              {/* Minimal CTA Row */}
              <div className="flex flex-wrap items-center gap-6 mt-8">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2.5 bg-[#e61922] hover:bg-[#cc151d] text-white text-sm font-medium tracking-wide px-6 py-3.5 transition-all duration-200 group"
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
                  className="inline-flex items-center gap-3 text-gray-200 hover:text-white text-sm font-medium tracking-wide group cursor-pointer transition-colors"
                >
                  <span className="w-10 h-10 rounded-full border border-white/40 group-hover:border-[#ef1c24] flex items-center justify-center transition-colors">
                    <Play size={13} className="fill-white text-white ml-0.5" />
                  </span>
                  <span>Watch Our Work</span>
                </button>
              </div>

              {/* Clean Hairline Stats Row */}
              <div className="mt-10 lg:mt-12 pt-6 border-t border-white/15 max-w-[460px]">
                <div className="grid grid-cols-3 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="text-white font-semibold text-xl sm:text-2xl tracking-tight leading-none">
                        {stat.value}
                      </div>
                      <div className="text-gray-400 text-[11px] sm:text-xs tracking-wide mt-1.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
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
              className="absolute top-3 right-3 z-10 w-10 h-10 bg-black/75 hover:bg-[#e61922] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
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
