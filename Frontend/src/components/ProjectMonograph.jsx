import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

function getPhotoGridSpan(idx) {
  // 10 photos: row1 = 3+3, row2 = 2+2+2, row3 = 3+3, row4 = 2+2+2 (all rows full 6 cols)
  const pattern = [
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
  ];
  return pattern[idx % pattern.length];
}

export default function ProjectMonograph({ article }) {
  const [activeCottageId, setActiveCottageId] = useState(
    article?.cottages?.[0]?.id || ""
  );
  const [lightboxItems, setLightboxItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const openLightbox = useCallback((items, index = 0) => {
    setLightboxItems(items);
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === 0 ? lightboxItems.length - 1 : prev - 1
    );
  }, [lightboxItems.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === lightboxItems.length - 1 ? 0 : prev + 1
    );
  }, [lightboxItems.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft" && lightboxItems.length > 1) goPrev();
      else if (e.key === "ArrowRight" && lightboxItems.length > 1) goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, lightboxItems.length, closeLightbox, goPrev, goNext]);

  if (!article) return null;

  const activeCottage =
    article.cottages?.find((c) => c.id === activeCottageId) ||
    article.cottages?.[0];
  const currentLightboxItem = lightboxItems[lightboxIndex];

  return (
    <div
      className="relative z-10 text-[#171717]"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* 01 / Key Metrics + Overview & Architectural Approach */}
      <section className="py-12 sm:py-16 border-t border-[#E5E0D8] bg-[#F9F7F3]">
        <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Index Bar */}
          <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3.5 mb-8">
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-[2px] bg-[#9E1C22]" />
              <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
                {article.badge || "Project Monograph"}
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
              ARCHITECTURAL DOSSIER
            </span>
          </div>

          {/* 4 Straight Manrope Metric Blocks */}
          {Array.isArray(article.stats) && article.stats.length > 0 && (
            <Reveal variant="up" delay={40} className="mb-10">
              <div className="bg-white rounded-2xl border border-[#E5E0D8] shadow-[0_14px_34px_-24px_rgba(28,25,23,0.14)] overflow-hidden">
                <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#ECE7DF]">
                  {article.stats.map((s, idx) => (
                    <div
                      key={s.label}
                      className={`p-6 sm:p-7 text-center ${
                        idx % 2 === 1
                          ? "border-l border-[#ECE7DF] lg:border-l-0"
                          : ""
                      }`}
                    >
                      <p className="text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums text-[#9E1C22]">
                        {s.value}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#62605B] mt-1.5">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {/* Overview & Approach Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Reveal variant="up" delay={60}>
              <div className="h-full bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.12)]">
                <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-2">
                  01 / Overview
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-[#171717] mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Project <span className="italic text-[#9E1C22]">Overview.</span>
                </h2>
                <p className="text-[15px] text-[#44403C] leading-[1.82]">
                  {article.overview}
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={110}>
              <div className="h-full bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.12)]">
                <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-2">
                  02 / Philosophy
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-[#171717] mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Architectural{" "}
                  <span className="italic text-[#9E1C22]">Approach.</span>
                </h2>
                <p className="text-[15px] text-[#44403C] leading-[1.82]">
                  {article.approach}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 / Overall Resort Site Plan — Balanced Split Layout (Zero Side Space) */}
      {article.sitePlan && (
        <section className="py-12 sm:py-16 bg-[#F2EFEA] border-t border-[#E5E0D8]">
          <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* LEFT: Editorial Description + Key Spatial Highlights + Action */}
              <div className="lg:col-span-6">
                <Reveal variant="up" delay={40}>
                  <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-2">
                    03 / Master Layout
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl lg:text-[2.7rem] font-bold text-[#171717] leading-tight mb-5"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    Overall Resort{" "}
                    <span className="italic text-[#9E1C22]">Site Plan.</span>
                  </h2>
                  <p className="text-[15px] sm:text-base text-[#44403C] leading-[1.82] border-l-[3px] border-[#9E1C22] pl-5 py-0.5 mb-7">
                    {article.sitePlan.description}
                  </p>

                  {Array.isArray(article.sitePlan.highlights) &&
                    article.sitePlan.highlights.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                        {article.sitePlan.highlights.map((item, idx) => (
                          <div
                            key={item.label}
                            className="bg-white rounded-xl border border-[#E5E0D8] p-4 shadow-[0_10px_24px_-20px_rgba(28,25,23,0.14)]"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-mono font-bold text-[#9E1C22]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <h3 className="text-xs font-bold tracking-[0.04em] text-[#171717]">
                                {item.label}
                              </h3>
                            </div>
                            <p className="text-xs text-[#62605B] leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                  <button
                    type="button"
                    onClick={() =>
                      openLightbox(
                        [
                          {
                            src: article.sitePlan.image,
                            caption: article.sitePlan.caption,
                          },
                        ],
                        0
                      )
                    }
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs font-semibold tracking-[0.12em] uppercase shadow-[0_10px_22px_-8px_rgba(158,28,34,0.45)] transition-colors cursor-pointer"
                  >
                    <Maximize2 size={14} />
                    <span>View Fullscreen Plan</span>
                  </button>
                </Reveal>
              </div>

              {/* RIGHT: Tightly Framed Site Plan Drawing (No Extra Side Margins) */}
              <div className="lg:col-span-6">
                <Reveal variant="up" delay={90}>
                  <button
                    type="button"
                    onClick={() =>
                      openLightbox(
                        [
                          {
                            src: article.sitePlan.image,
                            caption: article.sitePlan.caption,
                          },
                        ],
                        0
                      )
                    }
                    className="group relative block w-full max-w-[600px] lg:ml-auto bg-white rounded-2xl border border-[#E5E0D8] p-2.5 sm:p-3 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.18)] cursor-zoom-in text-left"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-[2.5px] border-l-[2.5px] border-[#9E1C22] rounded-tl-2xl z-10"
                    />
                    <div className="relative w-full rounded-xl overflow-hidden bg-[#FAF8F5]">
                      <img
                        src={article.sitePlan.image}
                        alt={article.sitePlan.caption}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/92 text-[#171717] group-hover:bg-[#9E1C22] group-hover:text-white flex items-center justify-center shadow-md transition-colors">
                        <Maximize2 size={15} />
                      </span>
                    </div>
                    <p className="mt-2.5 px-1 text-xs font-medium text-[#62605B]">
                      {article.sitePlan.caption} — Click to zoom fullscreen
                    </p>
                  </button>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 03 / Party Hall & Banquet Facilities */}
      {article.partyHall && (
        <section className="py-12 sm:py-16 bg-[#F9F7F3] border-t border-[#E5E0D8]">
          <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1.5">
                  04 / Hospitality Block
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-[#171717]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Party Hall &amp;{" "}
                  <span className="italic text-[#9E1C22]">
                    Banquet Facilities.
                  </span>
                </h2>
              </div>
              <p className="text-sm text-[#57534E] max-w-xl leading-relaxed">
                {article.partyHall.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {article.partyHall.items.map((item, idx) => (
                <Reveal
                  key={item.src}
                  variant="up"
                  delay={Math.min((idx % 3) * 70, 160)}
                  duration={620}
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(article.partyHall.items, idx)}
                    className="group h-full w-full flex flex-col bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22]/50 p-2.5 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.14)] hover:shadow-[0_22px_42px_-20px_rgba(28,25,23,0.22)] hover:-translate-y-1 transition-all duration-300 text-left cursor-zoom-in"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#FAF8F5]">
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#171717] group-hover:bg-[#9E1C22] group-hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm">
                        <Maximize2 size={13} />
                      </span>
                    </div>
                    <div className="px-2 pt-3 pb-1 flex items-center gap-2.5">
                      <span className="text-[10px] font-mono text-[#9E1C22] font-semibold shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#171717] line-clamp-2">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 04 / Interactive Cottage Typologies Explorer */}
      {Array.isArray(article.cottages) && article.cottages.length > 0 && (
        <section className="py-12 sm:py-16 bg-[#F2EFEA] border-t border-[#E5E0D8]">
          <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1.5">
                  05 / Accommodation Drawings
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-[#171717]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Cottage{" "}
                  <span className="italic text-[#9E1C22]">Typologies.</span>
                </h2>
              </div>

              {/* Clean Underline Cottage Tabs */}
              <div className="flex flex-nowrap items-center gap-1 sm:gap-2 border-b border-[#D8D3C9] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {article.cottages.map((c) => {
                  const active = c.id === activeCottage?.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveCottageId(c.id)}
                      className={`relative px-3.5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? "text-[#9E1C22]"
                          : "text-[#78716C] hover:text-[#171717]"
                      }`}
                    >
                      {c.code}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#9E1C22] transition-transform duration-300 origin-left ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {activeCottage && (
              <div
                key={activeCottage.id}
                className="content-swap-enter bg-white rounded-2xl border border-[#E5E0D8] p-5 sm:p-8 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.14)]"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#ECE7DF]">
                  <div>
                    <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1">
                      {activeCottage.code}
                    </span>
                    <h3
                      className="text-2xl sm:text-3xl font-bold text-[#171717]"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {activeCottage.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[#57534E] max-w-xl leading-relaxed">
                    {activeCottage.description}
                  </p>
                </div>

                {/* Balanced Drawing Grid (4 -> 2 cols, 6 -> 3 cols) */}
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 ${
                    activeCottage.items.length >= 6
                      ? "lg:grid-cols-3"
                      : "lg:grid-cols-2"
                  } gap-5`}
                >
                  {activeCottage.items.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => openLightbox(activeCottage.items, idx)}
                      className="group flex flex-col rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#9E1C22]/50 p-2.5 transition-all duration-300 text-left cursor-zoom-in"
                    >
                      <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-white">
                        <img
                          src={item.src}
                          alt={`${activeCottage.code} - ${item.caption}`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        />
                        <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/92 text-[#171717] group-hover:bg-[#9E1C22] group-hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm">
                          <Maximize2 size={13} />
                        </span>
                      </div>
                      <p className="px-1 pt-2.5 pb-0.5 text-xs font-semibold text-[#44403C]">
                        <span className="font-mono text-[#9E1C22] mr-2">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {item.caption}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 05 / Existing Resort Photographic Gallery (10 Real Photos) */}
      {article.photoGallery && (
        <section className="py-12 sm:py-16 bg-[#F9F7F3] border-t border-[#E5E0D8]">
          <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1.5">
                  06 / Photography
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-[#171717]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Existing Resort{" "}
                  <span className="italic text-[#9E1C22]">Photo Gallery.</span>
                </h2>
              </div>
              <p className="text-sm text-[#57534E] max-w-xl leading-relaxed">
                {article.photoGallery.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
              {article.photoGallery.items.map((photo, idx) => {
                const spanClass = getPhotoGridSpan(idx);
                const isWide = spanClass.includes("col-span-3");
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => openLightbox(article.photoGallery.items, idx)}
                    className={`group relative ${spanClass} ${
                      isWide ? "h-60 sm:h-72 lg:h-80" : "h-52 sm:h-60 lg:h-64"
                    } rounded-2xl overflow-hidden bg-white border border-[#E5E0D8] p-1.5 shadow-[0_12px_30px_-22px_rgba(28,25,23,0.16)] cursor-zoom-in text-left`}
                  >
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#1C1917]">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end justify-between p-4">
                        <span className="text-xs sm:text-[13px] font-medium text-white leading-snug pr-3">
                          {photo.caption}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white/90 text-[#171717] group-hover:bg-[#9E1C22] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <Maximize2 size={13} />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Closing Tagline Banner */}
            {article.tagline && (
              <div className="mt-12 rounded-2xl bg-[#1C1917] px-6 py-10 sm:py-12 text-center relative overflow-hidden">
                <p
                  className="text-2xl sm:text-3xl lg:text-4xl italic font-bold text-white tracking-tight"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {article.tagline}
                </p>
                {article.retreatSummary && (
                  <p className="text-xs sm:text-sm text-white/75 max-w-2xl mx-auto mt-3 leading-relaxed">
                    {article.retreatSummary}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Rendered in Portal (Always Above Navbar & Stacking Contexts) */}
      {lightboxOpen &&
        currentLightboxItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={closeLightbox}
            className="fixed inset-0 z-[10000] bg-black/94 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6"
          >
            <div
              className="w-full max-w-6xl flex items-center justify-between text-white gap-4 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono tracking-widest text-white/90 bg-white/15 px-3 py-1.5 rounded-full shrink-0">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(lightboxItems.length).padStart(2, "0")}
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/90 truncate">
                  {currentLightboxItem.caption}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close fullscreen view"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#9E1C22] hover:bg-[#C81018] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer shrink-0 shadow-lg"
              >
                <X size={16} />
                <span>Close</span>
              </button>
            </div>

            <div
              className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              {lightboxItems.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous"
                  className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#9E1C22] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                key={currentLightboxItem.src}
                src={currentLightboxItem.src}
                alt={currentLightboxItem.caption}
                className="max-h-[76vh] max-w-[88vw] w-auto h-auto min-w-[min(80vw,520px)] object-contain rounded-xl shadow-2xl"
              />

              {lightboxItems.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next"
                  className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#9E1C22] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-white/75 text-center max-w-xl shrink-0">
              {currentLightboxItem.caption} &nbsp;·&nbsp; Click outside or press Esc to close
            </p>
          </div>,
          document.body
        )}
    </div>
  );
}
