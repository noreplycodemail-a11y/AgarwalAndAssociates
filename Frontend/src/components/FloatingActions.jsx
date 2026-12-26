import React, { useEffect, useState } from "react";
import { ArrowUp, Calendar } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_NUMBER = "919335221186";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Agarwal & Associates, I would like to discuss an architectural project."
)}`;

export default function FloatingActions({ onOpenConsulting }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Fixed Right-Edge Vertical Pill: Let's Build Together */}
      <button
        type="button"
        onClick={onOpenConsulting}
        aria-label="Let's Build Together - Book Consultation"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-[900] inline-flex flex-col items-center gap-2 bg-[#E51B23] hover:bg-[#C81018] text-white py-3.5 px-2.5 sm:px-3 rounded-l-2xl shadow-[-6px_10px_28px_-6px_rgba(229,27,35,0.55)] transition-all duration-300 hover:-translate-x-0.5 cursor-pointer border-y border-l border-white/20"
      >
        <Calendar size={14} className="shrink-0" />
        <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
          Let&apos;s Build Together
        </span>
      </button>

      {/* Bottom-Right Floating Utility Stack: Back to Top + WhatsApp */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-[900] flex flex-col items-end gap-3">
        {/* Global Back to Top Button */}
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          title="Back to top"
          className={`w-11 h-11 rounded-full bg-white/95 hover:bg-[#9E1C22] border border-[#D8D3C9] hover:border-[#9E1C22] text-[#171717] hover:text-white shadow-[0_10px_24px_-8px_rgba(28,25,23,0.28)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
            showBackToTop
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <ArrowUp size={18} strokeWidth={2.2} />
        </button>

        {/* Floating WhatsApp Direct Chat Button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat with us on WhatsApp"
          className="group relative w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.65)] hover:scale-105 flex items-center justify-center transition-all duration-300"
        >
          {/* Subtle live ring pulse */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping [animation-duration:2.6s]"
          />
          <FaWhatsapp size={26} className="relative z-10" />

          {/* Hover Tooltip Label */}
          <span className="pointer-events-none hidden sm:block absolute right-full mr-3 px-3 py-1.5 rounded-full bg-[#171717] text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </>
  );
}
