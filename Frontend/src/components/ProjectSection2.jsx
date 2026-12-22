import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { fetchProjectData } from "../redux/dataSlice";
import { useDispatch, useSelector } from "react-redux";
import Reveal from "./Reveal";

const MAX_FEATURED = 7;

// Curated asymmetric architectural magazine layout spans (desktop lg+)
const BENTO_PATTERN = [
  "lg:col-span-8 lg:h-[460px] aspect-[16/10] lg:aspect-auto",
  "lg:col-span-4 lg:h-[460px] aspect-[4/3] lg:aspect-auto",
  "lg:col-span-4 lg:h-[380px] aspect-[4/3] lg:aspect-auto",
  "lg:col-span-4 lg:h-[380px] aspect-[4/3] lg:aspect-auto",
  "lg:col-span-4 lg:h-[380px] aspect-[4/3] lg:aspect-auto",
  "lg:col-span-5 lg:h-[410px] aspect-[4/3] lg:aspect-auto",
  "lg:col-span-7 lg:h-[410px] aspect-[16/10] lg:aspect-auto",
];

function getProjectCategory(project) {
  const raw = project?.category || project?.type || project?.projectType;
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  return "Architecture";
}

export default function ProjectSection2() {
  const dispatch = useDispatch();
  const { projectData, error, status } = useSelector((state) => state.data);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    if (!projectData || projectData.length === 0) {
      dispatch(fetchProjectData());
    }
  }, [dispatch, projectData]);

  const allProjects = useMemo(
    () => (Array.isArray(projectData) ? projectData : []),
    [projectData]
  );

  // Build filter tabs only when the API provides multiple distinct categories
  const categories = useMemo(() => {
    const found = new Set();
    allProjects.forEach((p) => {
      const raw = p?.category || p?.type || p?.projectType;
      if (typeof raw === "string" && raw.trim()) {
        found.add(raw.trim());
      }
    });
    return found.size > 1 ? ["All", ...Array.from(found).slice(0, 5)] : [];
  }, [allProjects]);

  const visibleProjects = useMemo(() => {
    const filtered =
      selectedCategory === "All"
        ? allProjects
        : allProjects.filter(
            (p) =>
              getProjectCategory(p).toLowerCase() ===
              selectedCategory.toLowerCase()
          );
    return filtered.slice(0, MAX_FEATURED);
  }, [allProjects, selectedCategory]);

  const isLoading = allProjects.length === 0 && status === "loading";

  return (
    <section
      aria-label="Featured Projects"
      className="relative bg-[#09090b] text-white py-14 md:py-16 lg:py-18 overflow-hidden"
    >
      {/* Subtle architectural grid backdrop matching dark theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.75) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Ambient subtle crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[8%] w-[380px] h-[380px] rounded-full bg-[#e61922]/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-[6%] w-[360px] h-[360px] rounded-full bg-[#e61922]/[0.06] blur-[110px]"
      />

      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Top Editorial Index Bar */}
        <Reveal variant="fade" duration={600}>
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 lg:mb-10">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#ef1c24]"
                aria-hidden="true"
              />
              <span className="text-gray-300 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase">
                Selected Works
              </span>
            </div>
            <span className="text-xs font-mono tracking-[0.16em] text-white/35">
              02 / PORTFOLIO
            </span>
          </div>
        </Reveal>

        {/* Heading + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 lg:mb-11">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-bold tracking-[-0.03em] text-white leading-[1.06]">
              Signature <span className="text-[#ef1c24]">Projects</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg mt-3 max-w-xl leading-relaxed">
              Curated landmarks blending timeless form, spatial precision, and
              modern living across India.
            </p>
          </Reveal>

          {categories.length > 0 && (
            <Reveal variant="up" delay={140}>
              <div className="flex flex-wrap items-center gap-1 sm:gap-2 border-b border-white/15">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`relative px-3 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                        active
                          ? "text-[#ef1c24]"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {cat}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#ef1c24] transition-transform duration-300 origin-left ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </Reveal>
          )}
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
            {BENTO_PATTERN.slice(0, 5).map((spanClass, i) => (
              <div
                key={i}
                className={`${spanClass} bg-white/[0.05] border border-white/10 animate-pulse`}
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && allProjects.length === 0 && (
          <div className="py-16 text-center border border-white/10 bg-white/[0.03]">
            <p className="text-gray-300 font-medium">
              Projects could not be loaded right now.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#ef1c24] hover:underline"
            >
              Browse Portfolio <ArrowRight size={15} />
            </Link>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && visibleProjects.length === 0 && (
          <div className="py-16 text-center border border-white/10 bg-white/[0.03]">
            <p className="text-gray-400">No featured projects available yet.</p>
          </div>
        )}

        {/* Asymmetric Editorial Bento Gallery */}
        {visibleProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
            {visibleProjects.map((project, idx) => {
              const spanClass =
                visibleProjects.length === 1
                  ? "lg:col-span-12 lg:h-[520px] aspect-[16/9] lg:aspect-auto"
                  : BENTO_PATTERN[idx % BENTO_PATTERN.length];
              const isHeroCard = idx === 0 || idx === 6;
              const categoryLabel = getProjectCategory(project);
              const imgSrc =
                project.mainImageUrl || project.otherImages?.[0] || "";
              const num = String(idx + 1).padStart(2, "0");

              return (
                <Reveal
                  key={project._id || project.slug || idx}
                  variant="up"
                  delay={Math.min((idx % 3) * 90, 240)}
                  duration={750}
                  className={spanClass}
                >
                  <Link
                    to={`/project/${project.slug}`}
                    className="group relative block w-full h-full overflow-hidden bg-[#121216] border border-white/10 hover:border-[#ef1c24]/50 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] transition-colors duration-300"
                  >
                    {/* High-Impact Architectural Photo */}
                    <img
                      src={imgSrc}
                      alt={project.title}
                      loading={idx < 2 ? "eager" : "lazy"}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />

                    {/* Refined Atmospheric Scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/28 to-black/10 opacity-90 group-hover:opacity-95 transition-opacity duration-500" />

                    {/* Top Corner Architectural Blueprint L-Ticks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t border-l border-white/50 group-hover:border-[#ef1c24] group-hover:w-6 group-hover:h-6 transition-all duration-300"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t border-r border-white/50 group-hover:border-[#ef1c24] group-hover:w-6 group-hover:h-6 transition-all duration-300"
                    />

                    {/* Top Row: Index + Category Micro Tag */}
                    <div className="absolute top-5 left-6 right-6 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.16em] text-white/90 bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ef1c24]" />
                        {num}
                      </span>
                      <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-white/85 bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1">
                        {categoryLabel}
                      </span>
                    </div>

                    {/* Bottom Info + Interactive Arrow Reveal */}
                    <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 flex items-end justify-between gap-4">
                      <div className="min-w-0 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                        <h3
                          className={`font-bold text-white leading-tight tracking-tight line-clamp-2 ${
                            isHeroCard
                              ? "text-2xl sm:text-[1.75rem] lg:text-[2rem]"
                              : "text-xl sm:text-[1.3rem]"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-2 text-xs sm:text-[13px] text-gray-300">
                          <MapPin size={13} className="text-[#ef1c24] shrink-0" />
                          <span className="truncate">
                            {project.location || "India"}
                          </span>
                        </div>
                      </div>

                      {/* Circular Interactive Action Button */}
                      <span className="w-11 h-11 rounded-full shrink-0 border border-white/40 bg-black/35 backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#e61922] group-hover:border-[#e61922] group-hover:scale-105 group-hover:-translate-y-1">
                        <ArrowUpRight
                          size={19}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>

                    {/* Bottom Sliding Red Accent Line */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ef1c24] group-hover:w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Bottom Editorial CTA Strip */}
        {visibleProjects.length > 0 && (
          <Reveal variant="up" delay={120}>
            <div className="mt-10 lg:mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-gray-400">
                Showing{" "}
                <strong className="text-white font-semibold">
                  {visibleProjects.length}
                </strong>{" "}
                of{" "}
                <strong className="text-white font-semibold">
                  {allProjects.length}
                </strong>{" "}
                featured architectural works.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-white hover:text-[#ef1c24] transition-colors group"
              >
                <span>Explore Full Portfolio</span>
                <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-[#ef1c24] group-hover:bg-[#e61922] group-hover:text-white flex items-center justify-center transition-all duration-200">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
