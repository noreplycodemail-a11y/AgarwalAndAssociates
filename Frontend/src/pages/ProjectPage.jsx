import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "../components/Breadcrumb";
import Reveal from "../components/Reveal";
import { fetchProjectData } from "../redux/dataSlice";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

const CATEGORIES = [
  { id: "all", name: "All Projects" },
  { id: "Residential", name: "Residential" },
  { id: "Commercial", name: "Commercial" },
  { id: "Institutional", name: "Institutional" },
  { id: "Urban-Planning", name: "Urban Planning" },
];

const BENTO_PATTERN = [
  { span: "lg:col-span-8 lg:h-[460px] aspect-[16/10] lg:aspect-auto", hero: true },
  { span: "lg:col-span-4 lg:h-[460px] aspect-[4/3] lg:aspect-auto", hero: false },
  { span: "lg:col-span-4 lg:h-[380px] aspect-[4/3] lg:aspect-auto", hero: false },
  { span: "lg:col-span-4 lg:h-[380px] aspect-[4/3] lg:aspect-auto", hero: false },
  { span: "lg:col-span-4 lg:h-[380px] aspect-[4/3] lg:aspect-auto", hero: false },
  { span: "lg:col-span-5 lg:h-[410px] aspect-[4/3] lg:aspect-auto", hero: false },
  { span: "lg:col-span-7 lg:h-[410px] aspect-[16/10] lg:aspect-auto", hero: true },
];

function getBentoSlot(idx, total) {
  const fullGroups = Math.floor(total / 7) * 7;
  if (idx < fullGroups) {
    return BENTO_PATTERN[idx % 7];
  }
  const rem = total - fullGroups;
  const rIdx = idx - fullGroups;

  if (rem === 1) {
    return { span: "lg:col-span-12 lg:h-[480px] aspect-[16/9] lg:aspect-auto", hero: true };
  }
  if (rem === 2) {
    return BENTO_PATTERN[rIdx]; // 8 + 4
  }
  if (rem === 3) {
    return { span: "lg:col-span-4 lg:h-[400px] aspect-[4/3] lg:aspect-auto", hero: false }; // 4 + 4 + 4
  }
  if (rem === 4) {
    return rIdx < 2
      ? BENTO_PATTERN[rIdx] // 8 + 4
      : { span: "lg:col-span-6 lg:h-[410px] aspect-[16/10] lg:aspect-auto", hero: true }; // 6 + 6
  }
  if (rem === 5) {
    return BENTO_PATTERN[rIdx]; // 8 + 4, 4 + 4 + 4
  }
  // rem === 6: 8 + 4, 6 + 6, 5 + 7
  const sixPattern = [
    BENTO_PATTERN[0],
    BENTO_PATTERN[1],
    { span: "lg:col-span-6 lg:h-[400px] aspect-[16/10] lg:aspect-auto", hero: true },
    { span: "lg:col-span-6 lg:h-[400px] aspect-[16/10] lg:aspect-auto", hero: true },
    BENTO_PATTERN[5],
    BENTO_PATTERN[6],
  ];
  return sixPattern[rIdx] || BENTO_PATTERN[rIdx % 7];
}

function getProjectCategory(project) {
  const raw = project?.category || project?.type || project?.projectType;
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  return "Architecture";
}

export default function ProjectPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState("all");

  const { projectData, status } = useSelector((state) => state.data);

  useEffect(() => {
    if (!Array.isArray(projectData) || projectData.length === 0) {
      dispatch(fetchProjectData());
    }
  }, [dispatch, projectData]);

  useEffect(() => {
    const type = searchParams.get("type");
    if (type) {
      setActiveFilter(type);
    } else {
      setActiveFilter("all");
    }
  }, [searchParams]);

  const handleFilterChange = (categoryId) => {
    setActiveFilter(categoryId);
    if (categoryId === "all") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ type: categoryId }, { replace: true });
    }
  };

  const allProjects = useMemo(
    () => (Array.isArray(projectData) ? projectData : []),
    [projectData]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return allProjects;
    return allProjects.filter(
      (project) =>
        getProjectCategory(project).toLowerCase() === activeFilter.toLowerCase()
    );
  }, [allProjects, activeFilter]);

  const isLoading = allProjects.length === 0 && status === "loading";

  return (
    <div
      className="bg-[#F9F7F3] text-[#171717] min-h-screen"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Keep Dark Breadcrumb Banner so transparent white floating header stays crisp */}
      <Breadcrumb
        title="Latest Projects"
        items={[{ name: "Projects", path: "/projects" }]}
      />

      <section className="relative py-14 md:py-18 lg:py-20 overflow-x-clip">
        {/* Subtle Architectural CAD Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* Editorial Index Bar */}
          <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3.5 mb-8">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#9E1C22]"
                aria-hidden="true"
              />
              <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
                Complete Portfolio
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
              {String(filteredProjects.length).padStart(2, "0")} /{" "}
              {String(allProjects.length).padStart(2, "0")} WORKS
            </span>
          </div>

          {/* Heading + Single-Line Home-Style Underline Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
            <Reveal variant="up" delay={40}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-[#171717] leading-[1.08]">
                Signature{" "}
                <span
                  className="italic font-bold text-[#9E1C22]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Projects.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#62605B] mt-2.5 max-w-lg leading-relaxed">
                Explore our curated collection of residential, commercial,
                institutional, and urban planning works.
              </p>
            </Reveal>

            <Reveal variant="up" delay={100} className="shrink-0 max-w-full">
              <div className="flex flex-nowrap items-center gap-1 sm:gap-2 border-b border-[#D8D3C9] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {CATEGORIES.map((category) => {
                  const active =
                    activeFilter.toLowerCase() === category.id.toLowerCase();
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleFilterChange(category.id)}
                      className={`relative px-2.5 xl:px-3.5 py-2.5 text-[11px] xl:text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? "text-[#9E1C22]"
                          : "text-[#78716C] hover:text-[#171717]"
                      }`}
                    >
                      {category.name}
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
            </Reveal>
          </div>

          {/* Loading Skeleton Grid (Bento Pattern) */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
              {BENTO_PATTERN.slice(0, 5).map((slot, i) => (
                <div
                  key={i}
                  className={`${slot.span} bg-[#EAE6DE] border border-[#DFD9CF] animate-pulse`}
                />
              ))}
            </div>
          )}

          {/* Home-Page Asymmetric Bento Project Cards Grid (Light Ivory Theme) */}
          {!isLoading && filteredProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
              {filteredProjects.map((project, idx) => {
                const { span, hero: isHeroCard } = getBentoSlot(
                  idx,
                  filteredProjects.length
                );
                const categoryLabel = getProjectCategory(project);
                const imgSrc =
                  project.mainImageUrl || project.otherImages?.[0] || "";
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <Reveal
                    key={project._id || project.slug || idx}
                    variant="up"
                    delay={Math.min((idx % 3) * 80, 200)}
                    duration={700}
                    className={span}
                  >
                    <Link
                      to={`/project/${project.slug}`}
                      className="group relative block w-full h-full overflow-hidden bg-[#292A2D] border border-[#D8D3C9] hover:border-[#E51B23]/80 shadow-[0_14px_34px_-22px_rgba(28,25,23,0.22)] hover:shadow-[0_24px_48px_-20px_rgba(28,25,23,0.34)] transition-all duration-300"
                    >
                      {/* Full-Bleed Project Image */}
                      {imgSrc && (
                        <img
                          src={imgSrc}
                          alt={project.title}
                          loading={idx < 2 ? "eager" : "lazy"}
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                        />
                      )}

                      {/* Atmospheric Dark Scrim */}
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

                      {/* Bottom Info + Circular Arrow Reveal */}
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
                            <MapPin
                              size={13}
                              className="text-[#ef1c24] shrink-0"
                            />
                            <span className="truncate">
                              {project.location || "India"}
                            </span>
                          </div>
                        </div>

                        {/* Circular Interactive Arrow Button */}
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

          {/* Empty Filter State */}
          {!isLoading && filteredProjects.length === 0 && (
            <div className="bg-white border border-[#E5E0D8] py-16 px-6 text-center">
              <p className="text-lg font-semibold text-[#171717]">
                No projects found in this category.
              </p>
              <p className="text-sm text-[#78716C] mt-1 mb-5">
                Try switching to another filter or view our complete portfolio.
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="px-5 py-2.5 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
