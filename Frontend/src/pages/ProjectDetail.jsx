import React, { useState, useEffect, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Images,
  Maximize2,
  X,
  Home,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjectData } from "../redux/dataSlice";
import InquiryModal from "../components/InquiryModal";
import Reveal from "../components/Reveal";
import ProjectMonograph from "../components/ProjectMonograph";
import { PROJECT_MONOGRAPHS } from "../Data/MountainBreezeArticle";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "32px 32px",
};

function extractProjectImages(project) {
  if (!project) return [];
  const rawList = [];

  const pushNested = (val) => {
    if (!val) return;
    if (Array.isArray(val)) {
      val.forEach(pushNested);
    } else if (typeof val === "string") {
      const trimmed = val.trim();
      if (trimmed) rawList.push(trimmed);
    } else if (typeof val === "object") {
      if (val.url) pushNested(val.url);
      else if (val.secure_url) pushNested(val.secure_url);
      else if (val.src) pushNested(val.src);
    }
  };

  pushNested(project.mainImageUrl);
  pushNested(project.details?.mainImageUrl);
  pushNested(project.image);
  pushNested(project.otherImages);
  pushNested(project.details?.otherImages);
  pushNested(project.galleryImages);
  pushNested(project.images);

  // Deduplicate while keeping the main image first
  return [...new Set(rawList.filter(Boolean))];
}

function getGallerySpanClass(idx, total) {
  if (total === 1) return "sm:col-span-2 md:col-span-6";
  if (total === 2) return "md:col-span-3";
  if (total === 4) return "md:col-span-3";
  const remainder = total % 3;
  if (remainder === 2 && idx >= total - 2) return "md:col-span-3";
  if (remainder === 1 && idx >= total - 4) return "md:col-span-3";
  return "md:col-span-2";
}

function getProjectId(item) {
  return item?._id || item?.id || item?.slug || "";
}

function getProjectCover(item) {
  if (!item) return "";
  return (
    item.mainImageUrl ||
    item.details?.mainImageUrl ||
    item.image ||
    (Array.isArray(item.otherImages) && item.otherImages[0]) ||
    ""
  );
}

function formatDate(date) {
  if (!date) return "";
  const dt = new Date(date);
  if (Number.isNaN(dt.getTime())) return String(date);
  return dt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { projectData, status } = useSelector((state) => state.data);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!Array.isArray(projectData) || projectData.length === 0) {
      dispatch(fetchProjectData());
    }
  }, [dispatch, projectData]);

  const project = useMemo(() => {
    if (!Array.isArray(projectData)) return null;
    return projectData.find((item) => item.slug === slug) || null;
  }, [projectData, slug]);

  const monograph = useMemo(
    () => (project?.slug ? PROJECT_MONOGRAPHS[project.slug] || null : null),
    [project?.slug]
  );

  const allImages = useMemo(() => extractProjectImages(project), [project]);

  const relatedProjects = useMemo(() => {
    if (!project || !Array.isArray(projectData)) return [];
    const currentId = getProjectId(project);
    const sameCategory = projectData
      .filter(
        (item) =>
          getProjectId(item) !== currentId &&
          String(item.category || "").toLowerCase() ===
            String(project.category || "").toLowerCase()
      )
      .slice(0, 3);

    if (sameCategory.length >= 3) return sameCategory;

    const others = projectData
      .filter(
        (item) =>
          getProjectId(item) !== currentId &&
          String(item.category || "").toLowerCase() !==
            String(project.category || "").toLowerCase()
      )
      .slice(0, 3 - sameCategory.length);

    return [...sameCategory, ...others];
  }, [project, projectData]);

  // Reset image viewer when navigating between projects
  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
  }, [slug]);

  const goPrev = useCallback(() => {
    if (allImages.length <= 1) return;
    setActiveImageIndex((prev) =>
      prev === 0 ? allImages.length - 1 : prev - 1
    );
  }, [allImages.length]);

  const goNext = useCallback(() => {
    if (allImages.length <= 1) return;
    setActiveImageIndex((prev) =>
      prev === allImages.length - 1 ? 0 : prev + 1
    );
  }, [allImages.length]);

  // Keyboard support for gallery & lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  // Loading state
  if (!project && (status === "loading" || !Array.isArray(projectData) || projectData.length === 0)) {
    return (
      <div className="min-h-screen bg-[#F9F7F3] flex flex-col">
        <div className="h-28 bg-[#121110]" />
        <section className="flex-1 flex flex-col items-center justify-center px-6 py-24">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-[#E5E0D8]" />
            <div className="absolute inset-0 rounded-full border-2 border-[#9E1C22] border-t-transparent animate-spin" />
            <span className="text-[11px] font-bold tracking-wider text-[#171717]">
              AA
            </span>
          </div>
          <p className="mt-4 text-sm font-medium text-[#62605B] tracking-wide">
            Loading project details...
          </p>
        </section>
      </div>
    );
  }

  // Not found state
  if (!project) {
    return (
      <div className="min-h-screen bg-[#F9F7F3] flex flex-col">
        <div className="h-28 bg-[#121110]" />
        <section
          className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-3">
            404 / Not Found
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold text-[#171717] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Project Not Found.
          </h1>
          <p className="text-sm text-[#62605B] max-w-md mb-8">
            We couldn&apos;t locate this project in our portfolio. It may have
            been updated or moved.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-sm font-semibold transition-colors"
          >
            <ChevronLeft size={16} />
            <span>Back to All Projects</span>
          </Link>
        </section>
      </div>
    );
  }

  const activeImage = allImages[activeImageIndex] || allImages[0] || "";
  const updatedLabel = formatDate(project.updatedAt || project.createdAt || project.year);

  return (
    <>
      <InquiryModal isOpen={modalOpen} closeModal={() => setModalOpen(false)} />

      <div
        className="relative bg-[#F9F7F3] text-[#171717] min-h-screen overflow-x-clip"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        {/* Subtle Architectural Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        {/* Cinematic Dark Full-Bleed Project Hero Banner (keeps transparent white header razor-sharp) */}
        <section className="relative z-10 min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] flex items-end overflow-hidden bg-[#121110]">
          {/* Background Cover Photo */}
          {(allImages[0] || "") && (
            <img
              src={allImages[0]}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover object-center scale-[1.03]"
            />
          )}

          {/* Rich Dark Architectural Scrim (Stronger at top for header legibility & bottom for title) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"
          />

          {/* Hero Content */}
          <div className="relative z-10 w-full container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-10 sm:pb-12">
            {/* Breadcrumb + Back Link Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs text-white/75 overflow-x-auto whitespace-nowrap"
              >
                <Link
                  to="/"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <Home size={13} />
                  <span>Home</span>
                </Link>
                <ChevronRight size={13} className="text-white/40 shrink-0" />
                <Link
                  to="/projects"
                  className="hover:text-white transition-colors"
                >
                  Projects
                </Link>
                <ChevronRight size={13} className="text-white/40 shrink-0" />
                <span className="text-white font-semibold truncate max-w-[200px] sm:max-w-[320px]">
                  {project.title}
                </span>
              </nav>

              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-white/90 hover:text-[#FF4D55] transition-colors group shrink-0"
              >
                <ChevronLeft
                  size={15}
                  className="transition-transform group-hover:-translate-x-0.5"
                />
                <span>All Projects</span>
              </Link>
            </div>

            {/* Category + Photo Count */}
            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              {project.category && (
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/14 backdrop-blur-md border border-white/20 text-[11px] font-semibold tracking-[0.16em] uppercase text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E51B23]" />
                  {project.category}
                </span>
              )}
              {allImages.length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">
                  <Images size={12} className="text-[#FF4D55]" />
                  {allImages.length}{" "}
                  {allImages.length === 1 ? "Photo" : "Photos"}
                </span>
              )}
            </div>

            {/* Title */}
            <h1
              className="text-3xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-[-0.02em] leading-[1.06] text-white max-w-4xl drop-shadow-sm"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {project.title}
            </h1>

            {/* Red Accent Bar + Meta */}
            <div className="w-16 h-[3px] bg-[#E51B23] rounded-full mt-4 mb-4" />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/85">
              {project.location && (
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-[#FF4D55] shrink-0" />
                  <span>{project.location}</span>
                </span>
              )}
              {updatedLabel && (
                <span className="inline-flex items-center gap-2">
                  <Calendar size={15} className="text-[#FF4D55] shrink-0" />
                  <span>{updatedLabel}</span>
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Main Showcase Area: Gallery Stage + Sticky Project Dossier */}
        <section className="relative z-10 py-8 sm:py-12 lg:py-14">
          <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8">
              {/* LEFT: Primary Interactive Image Stage + Thumbnail Strip + Full Contact Sheet */}
              <div className="lg:col-span-8 space-y-6">
                {/* Main Image Frame */}
                <div className="relative bg-white p-2.5 sm:p-3.5 rounded-2xl border border-[#E5E0D8] shadow-[0_24px_60px_-28px_rgba(28,25,23,0.18)]">
                  {/* Corner Architectural L-Ticks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-[2.5px] border-l-[2.5px] border-[#9E1C22] rounded-tl-2xl z-20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 border-b-[2px] border-r-[2px] border-[#171717]/25 rounded-br-2xl z-20"
                  />

                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#1C1917] group">
                    {activeImage && (
                      <img
                        key={activeImage}
                        src={activeImage}
                        alt={`${project.title} - Photo ${activeImageIndex + 1}`}
                        onClick={() => setLightboxOpen(true)}
                        className="content-swap-enter w-full h-full object-cover cursor-zoom-in transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    )}

                    {/* Subtle Gradient Scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

                    {/* Top-Right Fullscreen Lightbox Trigger */}
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Open image fullscreen"
                      className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-[#9E1C22] text-[#171717] hover:text-white flex items-center justify-center shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer"
                    >
                      <Maximize2 size={16} />
                    </button>

                    {/* Prev / Next Overlay Arrows */}
                    {allImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Previous project image"
                          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-[#171717] text-[#171717] hover:text-white flex items-center justify-center shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer"
                        >
                          <ChevronLeft size={19} />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next project image"
                          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-[#9E1C22] text-[#171717] hover:text-white flex items-center justify-center shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer"
                        >
                          <ChevronRight size={19} />
                        </button>
                      </>
                    )}

                    {/* Bottom Image Counter & Hint */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-mono tracking-wider">
                        {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                        {String(allImages.length).padStart(2, "0")}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white/90 text-[11px]">
                        Click image to expand
                      </span>
                    </div>
                  </div>
                </div>

                {/* Clickable Thumbnail Strip (Shows ALL uploaded images) */}
                {allImages.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
                    {allImages.map((imgUrl, idx) => {
                      const isActive = idx === activeImageIndex;
                      return (
                        <button
                          key={`${imgUrl}-${idx}`}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`View image ${idx + 1}`}
                          className={`relative shrink-0 w-24 sm:w-28 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                            isActive
                              ? "border-[#9E1C22] shadow-[0_6px_18px_-6px_rgba(158,28,34,0.45)] scale-[1.02]"
                              : "border-transparent opacity-65 hover:opacity-100 hover:border-[#D8D3C9]"
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${project.title} thumbnail ${idx + 1}`}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          {idx === 0 && (
                            <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-[9px] font-semibold uppercase tracking-wider text-white">
                              Cover
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Full Project Gallery Grid (All Admin-Uploaded Photos) */}
                {allImages.length > 1 && (
                  <div className="pt-8 border-t border-[#E5E0D8]">
                    <div className="flex items-end justify-between gap-4 mb-6">
                      <div>
                        <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1">
                          Visual Archive
                        </p>
                        <h2
                          className="text-2xl sm:text-3xl font-bold text-[#171717]"
                          style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                          }}
                        >
                          Project{" "}
                          <span className="italic text-[#9E1C22]">
                            Gallery.
                          </span>
                        </h2>
                      </div>
                      <span className="text-xs font-mono text-[#82796E]">
                        {String(allImages.length).padStart(2, "0")} Photos
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
                      {allImages.map((imgUrl, idx) => {
                        const spanClass = getGallerySpanClass(idx, allImages.length);
                        const isWide = spanClass.includes("md:col-span-3") || spanClass.includes("md:col-span-6");
                        return (
                          <button
                            key={`grid-${imgUrl}-${idx}`}
                            type="button"
                            onClick={() => {
                              setActiveImageIndex(idx);
                              setLightboxOpen(true);
                            }}
                            className={`group relative ${spanClass} ${
                              isWide ? "h-56 sm:h-64 xl:h-72" : "h-48 sm:h-52 xl:h-56"
                            } rounded-xl overflow-hidden bg-white border border-[#E5E0D8] p-1.5 shadow-sm hover:shadow-[0_18px_36px_-18px_rgba(28,25,23,0.22)] hover:-translate-y-1 transition-all duration-300 cursor-pointer text-left`}
                          >
                            <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#1C1917]">
                              <img
                                src={imgUrl}
                                alt={`${project.title} gallery view ${idx + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                                <span className="text-[11px] font-mono text-white tracking-wider">
                                  {String(idx + 1).padStart(2, "0")} /{" "}
                                  {String(allImages.length).padStart(2, "0")}
                                </span>
                                <span className="w-7 h-7 rounded-full bg-white/90 text-[#171717] flex items-center justify-center">
                                  <Maximize2 size={12} />
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT: Sticky Architectural Project Dossier (glides smoothly alongside gallery on scroll) */}
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <Reveal variant="up" delay={90}>
                    <div className="relative bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.16)] overflow-hidden">
                    {/* Top Crimson Hairline */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#9E1C22] via-[#C4161C] to-[#9E1C22]/20"
                    />

                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="w-6 h-[2px] bg-[#9E1C22]" />
                      <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#82796E]">
                        Project Overview
                      </span>
                    </div>

                    <p className="text-[15px] text-[#44403C] leading-[1.78] whitespace-pre-line mb-7">
                      {project.description}
                    </p>

                    {/* Structured Key Specs */}
                    <div className="border-t border-[#ECE7DF] divide-y divide-[#ECE7DF] mb-7">
                      {project.location && (
                        <div className="py-4 flex items-start gap-3.5">
                          <span className="w-9 h-9 rounded-lg bg-[#FAF6F2] border border-[#EDE7DF] flex items-center justify-center text-[#9E1C22] shrink-0">
                            <MapPin size={16} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#82796E]">
                              Location
                            </p>
                            <p className="text-sm font-semibold text-[#171717] mt-0.5 leading-snug">
                              {project.location}
                            </p>
                          </div>
                        </div>
                      )}

                      {project.category && (
                        <div className="py-4 flex items-start gap-3.5">
                          <span className="w-9 h-9 rounded-lg bg-[#FAF6F2] border border-[#EDE7DF] flex items-center justify-center text-[#9E1C22] shrink-0">
                            <Building2 size={16} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#82796E]">
                              Category
                            </p>
                            <p className="text-sm font-semibold text-[#171717] capitalize mt-0.5">
                              {project.category}
                            </p>
                          </div>
                        </div>
                      )}

                      {updatedLabel && (
                        <div className="py-4 flex items-start gap-3.5">
                          <span className="w-9 h-9 rounded-lg bg-[#FAF6F2] border border-[#EDE7DF] flex items-center justify-center text-[#9E1C22] shrink-0">
                            <Calendar size={16} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#82796E]">
                              Last Updated
                            </p>
                            <p className="text-sm font-semibold text-[#171717] mt-0.5">
                              {updatedLabel}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="py-4 flex items-start gap-3.5">
                        <span className="w-9 h-9 rounded-lg bg-[#FAF6F2] border border-[#EDE7DF] flex items-center justify-center text-[#9E1C22] shrink-0">
                          <Images size={16} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#82796E]">
                            Media Archive
                          </p>
                          <p className="text-sm font-semibold text-[#171717] mt-0.5">
                            {allImages.length}{" "}
                            {allImages.length === 1
                              ? "Photograph"
                              : "Photographs"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="w-full py-3.5 px-5 rounded-xl bg-[#9E1C22] hover:bg-[#82151A] text-white text-sm font-semibold tracking-wide flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(158,28,34,0.45)] transition-all duration-200 cursor-pointer group"
                    >
                      <span>Request Similar Project</span>
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Architectural Monograph (when enriched docs data exists for this project) */}
        {monograph && <ProjectMonograph article={monograph} />}

        {/* Similar Projects Section */}
        {relatedProjects.length > 0 && (
          <section className="relative z-10 py-14 sm:py-16 lg:py-20 border-t border-[#E5E0D8] bg-[#F2EFEA]">
            <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-2">
                    Explore More
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl font-bold text-[#171717]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Similar{" "}
                    <span className="italic text-[#9E1C22]">Projects.</span>
                  </h2>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#9E1C22] border-b border-[#171717] hover:border-[#9E1C22] pb-1 transition-colors group w-fit"
                >
                  <span>View All Projects</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((item) => {
                  const itemCover = getProjectCover(item);
                  return (
                    <Link
                      key={getProjectId(item)}
                      to={`/project/${item.slug}`}
                      className="group bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22]/50 overflow-hidden shadow-[0_12px_30px_-22px_rgba(28,25,23,0.16)] hover:shadow-[0_22px_44px_-22px_rgba(28,25,23,0.24)] hover:-translate-y-1.5 transition-all duration-400 flex flex-col"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#1C1917]">
                        {itemCover && (
                          <img
                            src={itemCover}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        {item.category && (
                          <span className="absolute bottom-3 left-3.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[10px] font-semibold tracking-[0.14em] uppercase text-[#171717]">
                            {item.category}
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex flex-col flex-grow">
                        <h3 className="text-lg font-bold text-[#171717] group-hover:text-[#9E1C22] leading-snug line-clamp-2 transition-colors">
                          {item.title}
                        </h3>
                        {item.location && (
                          <p className="flex items-center gap-1.5 text-xs text-[#78716C] mt-2">
                            <MapPin size={12} className="text-[#9E1C22] shrink-0" />
                            <span className="truncate">{item.location}</span>
                          </p>
                        )}
                        <div className="mt-4 pt-3.5 border-t border-[#ECE7DF] flex items-center justify-between text-xs font-semibold tracking-[0.12em] uppercase text-[#171717] group-hover:text-[#9E1C22] transition-colors">
                          <span>View Project</span>
                          <ArrowUpRight
                            size={14}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Lightbox Viewer (Rendered in Portal above Navbar) */}
      {lightboxOpen &&
        activeImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Project Image Lightbox"
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[10000] bg-black/94 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6"
          >
            {/* Top Bar */}
            <div
              className="w-full max-w-6xl flex items-center justify-between text-white shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono tracking-widest text-white/90 bg-white/15 px-3 py-1.5 rounded-full shrink-0">
                  {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                  {String(allImages.length).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-white/90 truncate hidden sm:inline">
                  {project.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#9E1C22] hover:bg-[#C81018] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer shrink-0 shadow-lg"
              >
                <X size={16} />
                <span>Close</span>
              </button>
            </div>

          {/* Center Image + Arrows */}
          <div
            className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {allImages.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-[#9E1C22] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <img
              key={`lb-${activeImage}`}
              src={activeImage}
              alt={`${project.title} fullscreen view ${activeImageIndex + 1}`}
              className="max-h-[72vh] max-w-full object-contain rounded-xl shadow-2xl"
            />

            {allImages.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-[#9E1C22] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Rail */}
          {allImages.length > 1 && (
            <div
              className="flex items-center gap-2.5 max-w-full overflow-x-auto pb-1 shrink-0 [scrollbar-width:thin]"
              onClick={(e) => e.stopPropagation()}
            >
              {allImages.map((imgUrl, idx) => (
                <button
                  key={`lb-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === activeImageIndex
                      ? "border-[#E51B23] opacity-100 scale-105"
                      : "border-transparent opacity-50 hover:opacity-85"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>,
          document.body
        )}
    </>
  );
}
