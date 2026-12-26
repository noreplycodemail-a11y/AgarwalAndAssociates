import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, MapPin, Check } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "../components/Breadcrumb";
import Reveal from "../components/Reveal";
import services from "../Data/ServiceData";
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
  { id: "Hospitality", name: "Hospitality" },
  { id: "Educational", name: "Educational" },
  { id: "Industrial", name: "Industrial" },
];

const CATEGORY_MATCHERS = {
  hospitality:
    /\b(resort|resorts|hotel|hotels|banquet|retreat|cottage|cottages|hospitality|lodge|guest\s?house|mountain\s?breeze|jungle\s?creek)\b/i,
  educational:
    /\b(academy|college|school|university|institute|iti|rgi|educational|training\s+campus|vidyalaya|campus)\b/i,
  industrial:
    /\b(factory|industrial|plant|warehouse|manufacturing|mill|workshop|dairy|cold\s?storage)\b/i,
};

function normalizeCategoryKey(val = "") {
  return String(val || "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "-");
}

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
    const filterKey = normalizeCategoryKey(activeFilter);
    const matcher = CATEGORY_MATCHERS[filterKey];
    return allProjects.filter((project) => {
      if (normalizeCategoryKey(getProjectCategory(project)) === filterKey) {
        return true;
      }
      if (matcher) {
        const text = `${project?.title || ""} ${project?.slug || ""} ${
          project?.description || ""
        }`;
        return matcher.test(text);
      }
      return false;
    });
  }, [allProjects, activeFilter]);

  const matchedService = useMemo(() => {
    if (activeFilter === "all") return null;
    const filterKey = normalizeCategoryKey(activeFilter);
    return (
      services.find((s) => normalizeCategoryKey(s.id) === filterKey) || null
    );
  }, [activeFilter]);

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

      <section className="relative py-10 md:py-12 lg:py-14 overflow-x-clip">
        {/* Subtle Architectural CAD Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* Full Visible Wrapping Category Filter Bar (Zero Horizontal Slider) */}
          <div className="border-b border-[#D8D3C9] pb-1 mb-8 lg:mb-10">
            <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1">
              {CATEGORIES.map((category) => {
                const active =
                  normalizeCategoryKey(activeFilter) ===
                  normalizeCategoryKey(category.id);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleFilterChange(category.id)}
                    className={`relative px-2.5 py-2 text-[11px] xl:text-xs font-semibold tracking-[0.09em] uppercase whitespace-nowrap transition-colors cursor-pointer ${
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
          </div>

          {/* Matching Expertise Feature Card (when an Expertise filter tab is active) */}
          {matchedService && (
            <Reveal variant="up" delay={30} className="mb-8 lg:mb-10">
              <div className="group relative grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22]/45 shadow-[0_18px_46px_-28px_rgba(28,25,23,0.16)] overflow-hidden transition-colors">
                <div className="lg:col-span-5 p-2.5 sm:p-3">
                  <div className="relative h-full min-h-[220px] sm:min-h-[260px] rounded-xl overflow-hidden bg-[#1C1917]">
                    <img
                      src={matchedService.image}
                      alt={matchedService.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[10px] font-bold tracking-[0.14em] uppercase text-[#171717]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9E1C22]" />
                      Our Expertise
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <span className="w-11 h-11 rounded-xl bg-[#F4EBEB] text-[#9E1C22] flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5 [&>svg]:mb-0">
                        {matchedService.icon}
                      </span>
                      <h3
                        className="text-2xl sm:text-3xl font-bold text-[#171717] leading-tight"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        {matchedService.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed mb-5">
                      {matchedService.description}
                    </p>

                    {Array.isArray(matchedService.features) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                        {matchedService.features.slice(0, 4).map((feat) => (
                          <div
                            key={feat}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#44403C]"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#9E1C22]/12 text-[#9E1C22] flex items-center justify-center shrink-0 mt-0.5">
                              <Check size={10} strokeWidth={3} />
                            </span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#ECE7DF]">
                    <Link
                      to={`/services/${matchedService.id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs font-semibold tracking-wider uppercase transition-colors group/btn"
                    >
                      <span>Explore Full Service</span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D8D3C9] hover:border-[#171717] text-[#171717] text-xs font-semibold tracking-wider uppercase transition-colors"
                    >
                      <span>Request Consultation</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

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
            <div className="bg-white rounded-2xl border border-[#E5E0D8] py-12 px-6 text-center">
              <p className="text-base sm:text-lg font-semibold text-[#171717]">
                {matchedService
                  ? `Dedicated ${matchedService.title} projects are being updated.`
                  : "No projects found in this category."}
              </p>
              <p className="text-sm text-[#78716C] mt-1 mb-5">
                {matchedService
                  ? "Explore the service details above or browse our complete project portfolio."
                  : "Try switching to another filter or view our complete portfolio."}
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="px-5 py-2.5 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
              >
                Show All {allProjects.length} Projects
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
