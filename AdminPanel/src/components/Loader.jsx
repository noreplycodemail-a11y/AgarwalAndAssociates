import React from "react";
import aaLogo from "../assets/logo.png";

/**
 * Branded reusable loader for the Admin Panel.
 * Uses subtle dual-ring crimson spinner with the AA logo center badge.
 */
const Loader = ({
  label = "Loading data...",
  sublabel = "Please wait a moment",
  fullHeight = false,
  compact = false,
}) => {
  if (compact) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center py-10 px-4"
      >
        <div className="relative w-12 h-12 flex items-center justify-center mb-3">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[3px] border-neutral-200"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-red-600 border-r-red-500/40 animate-spin"
          />
          <img
            src={aaLogo}
            alt="Loading"
            className="w-6 h-auto object-contain animate-pulse"
          />
        </div>
        <p className="text-sm font-medium text-neutral-700">{label}</p>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center px-6 ${
        fullHeight ? "min-h-[65vh]" : "min-h-[300px] py-14"
      }`}
    >
      {/* Dual-Ring Architectural Spinner with AA Center Hub */}
      <div className="relative w-20 h-20 flex items-center justify-center mb-5">
        {/* Outer Subtle Track */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-[3px] border-neutral-200/80"
        />
        {/* Outer Crimson Arc */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-red-600 border-r-red-500/40 animate-spin"
        />
        {/* Inner Reverse Charcoal Arc */}
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full border-2 border-transparent border-b-neutral-800 border-l-neutral-400/50 animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "1.1s" }}
        />
        {/* Soft Center Badge */}
        <div className="w-11 h-11 rounded-full bg-white shadow-sm border border-neutral-100 flex items-center justify-center p-1.5">
          <img
            src={aaLogo}
            alt="Agarwal & Associates"
            className="w-full h-auto object-contain animate-pulse"
          />
        </div>
      </div>

      <p className="text-base font-semibold text-neutral-900 tracking-tight">
        {label}
      </p>
      {sublabel && (
        <p className="text-xs text-neutral-500 mt-1">{sublabel}</p>
      )}

      {/* Animated Dots */}
      <div aria-hidden="true" className="flex items-center gap-1.5 mt-4">
        <span
          className="w-1.5 h-1.5 rounded-full bg-red-600 animate-bounce"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce"
          style={{ animationDelay: "150ms" }}
        />
        <span
          className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce"
          style={{ animationDelay: "300ms" }}
        />
      </div>
    </div>
  );
};

export default Loader;
