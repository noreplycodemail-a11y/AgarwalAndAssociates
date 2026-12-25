import React, { useEffect, useMemo } from "react";
import {
  ChevronLeft,
  ArrowUpRight,
  ArrowRight,
  Check,
  MapPin,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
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

function getRelatedProjects(serviceId, allProjects) {
  if (!Array.isArray(allProjects) || allProjects.length === 0) return [];
  const preferredMap = {
    "urban-planning": ["urban-planning", "institutional", "commercial"],
    "interior-design": ["residential", "commercial"],
    "engineering-services": ["institutional", "commercial", "residential"],
    "project-management": ["commercial", "institutional", "residential"],
    "architectural-consultant": ["residential", "institutional", "commercial"],
  };
  const prefs = preferredMap[serviceId] || [];

  const matched = [];
  for (const cat of prefs) {
    for (const p of allProjects) {
      if (
        String(p.category || "").toLowerCase() === cat &&
        !matched.some((m) => (m._id || m.slug) === (p._id || p.slug))
      ) {
        matched.push(p);
      }
      if (matched.length >= 3) return matched;
    }
  }

  for (const p of allProjects) {
    if (!matched.some((m) => (m._id || m.slug) === (p._id || p.slug))) {
      matched.push(p);
    }
    if (matched.length >= 3) break;
  }

  return matched;
}

export default function ServicePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { projectData } = useSelector((state) => state.data);

  useEffect(() => {
    if (!Array.isArray(projectData) || projectData.length === 0) {
      dispatch(fetchProjectData());
    }
  }, [dispatch, projectData]);

  const activeIndex = useMemo(
    () => (id ? services.findIndex((s) => s.id === id) : -1),
    [id]
  );

  const activeService = activeIndex >= 0 ? services[activeIndex] : null;

  const otherServices = useMemo(
    () =>
      activeService
        ? services.filter((s) => s.id !== activeService.id)
        : services,
    [activeService]
  );

  const relatedProjects = useMemo(
    () =>
      activeService
        ? getRelatedProjects(activeService.id, projectData)
        : [],
    [activeService, projectData]
  );

  const handleServiceSelect = (serviceId) => {
    navigate(`/services/${serviceId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const breadcrumbItems = activeService
    ? [
        { name: "Services", path: "/services" },
        { name: activeService.title, path: `/services/${activeService.id}` },
      ]
    : [{ name: "Services", path: "/services" }];

  return (
    <div
      className="bg-[#F9F7F3] text-[#171717] min-h-screen overflow-x-clip"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Keep Dark Breadcrumb Banner so transparent white floating header stays sharp */}
      <Breadcrumb
        title={activeService ? activeService.title : "Our Services"}
        items={breadcrumbItems}
      />

      {activeService ? (
        /* ==================== SERVICE DETAIL VIEW ==================== */
        <>
          <section className="relative py-12 md:py-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={GRID_STYLE}
            />

            <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              {/* Top Utility Row */}
              <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3.5 mb-8 lg:mb-10">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E1C22] hover:text-[#171717] transition-colors group"
                >
                  <ChevronLeft
                    size={15}
                    className="transition-transform group-hover:-translate-x-0.5"
                  />
                  <span>Back to All Services</span>
                </Link>
                <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
                  {String(activeIndex + 1).padStart(2, "0")} / SERVICE DETAIL
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10">
                {/* LEFT: Main Architectural Service Dossier */}
                <div className="lg:col-span-8">
                  <Reveal variant="up" delay={40}>
                    <div className="bg-white rounded-2xl border border-[#E5E0D8] shadow-[0_20px_50px_-28px_rgba(28,25,23,0.14)] p-5 sm:p-8 xl:p-10">
                      {/* Service Hero Image Frame */}
                      {activeService.image && (
                        <div className="relative mb-8 p-2 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5]">
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-[2.5px] border-l-[2.5px] border-[#9E1C22] rounded-tl-xl z-10"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 border-b-[2px] border-r-[2px] border-[#171717]/25 rounded-br-xl z-10"
                          />

                          <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-[#1C1917]">
                            <img
                              key={activeService.id}
                              src={activeService.image}
                              alt={activeService.title}
                              className="content-swap-enter w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-mono tracking-[0.16em]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#E51B23]" />
                                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                                {String(services.length).padStart(2, "0")}
                              </span>
                              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[10px] font-semibold tracking-[0.16em] uppercase text-[#171717]">
                                {activeService.title}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Icon + Title */}
                      <div className="flex items-center gap-4 mb-5">
                        <span className="w-14 h-14 rounded-2xl bg-[#F4EBEB] text-[#9E1C22] flex items-center justify-center shrink-0 [&>svg]:mb-0">
                          {activeService.icon}
                        </span>
                        <h2
                          className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[-0.02em] text-[#171717] leading-tight"
                          style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                          }}
                        >
                          {activeService.title}
                        </h2>
                      </div>

                      {/* Lead Description */}
                      <p className="text-[15.5px] sm:text-[17px] text-[#44403C] leading-[1.8] border-l-[3px] border-[#9E1C22] pl-5 py-1 mb-9">
                        {activeService.description}
                      </p>

                      {/* What We Offer + Our Process */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl bg-[#FAF8F5] border border-[#EDE7DF] p-6">
                          <div className="flex items-center gap-2.5 mb-5">
                            <span className="w-5 h-[2px] bg-[#9E1C22]" />
                            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#171717]">
                              What We Offer
                            </h3>
                          </div>
                          <ul className="space-y-3.5">
                            {activeService.features.map((feature, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm text-[#44403C] leading-relaxed"
                              >
                                <span className="w-5 h-5 rounded-full bg-[#9E1C22]/12 text-[#9E1C22] flex items-center justify-center shrink-0 mt-0.5">
                                  <Check size={12} strokeWidth={2.5} />
                                </span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-[#FAF8F5] border border-[#EDE7DF] p-6">
                          <div className="flex items-center gap-2.5 mb-5">
                            <span className="w-5 h-[2px] bg-[#9E1C22]" />
                            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#171717]">
                              Our Process
                            </h3>
                          </div>
                          <ol className="space-y-3.5">
                            {activeService.process.map((step, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm text-[#44403C] leading-relaxed"
                              >
                                <span className="w-6 h-6 rounded-full bg-[#9E1C22] text-white text-[11px] font-mono font-semibold flex items-center justify-center shrink-0">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <span className="pt-0.5">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* RIGHT: Sticky Sidebar (Other Services with Real Photos + CTA) */}
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28 space-y-6">
                    <div className="bg-white rounded-2xl border border-[#E5E0D8] p-5 sm:p-6 shadow-[0_18px_46px_-28px_rgba(28,25,23,0.14)]">
                      <div className="flex items-center justify-between border-b border-[#ECE7DF] pb-3 mb-4">
                        <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#171717]">
                          Other Services
                        </h3>
                        <span className="text-[11px] font-mono text-[#82796E]">
                          {String(otherServices.length).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {otherServices.map((srv) => (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => handleServiceSelect(srv.id)}
                            className="group w-full flex items-center gap-3.5 p-2.5 rounded-xl border border-transparent hover:border-[#E5E0D8] hover:bg-[#FAF8F5] text-left transition-all duration-200 cursor-pointer"
                          >
                            <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#1C1917] shrink-0">
                              <img
                                src={srv.image}
                                alt={srv.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-bold text-[#171717] group-hover:text-[#9E1C22] leading-snug transition-colors truncate">
                                {srv.title}
                              </h4>
                              <p className="text-xs text-[#78716C] line-clamp-2 mt-0.5 leading-relaxed">
                                {srv.shortDesc}
                              </p>
                            </div>
                            <ArrowUpRight
                              size={15}
                              className="text-[#A8A29E] group-hover:text-[#9E1C22] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Minimal Consultation CTA Card */}
                    <div className="relative bg-white rounded-2xl border border-[#E5E0D8] p-6 shadow-[0_18px_46px_-28px_rgba(28,25,23,0.14)] overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-0 right-0 h-[3px] bg-[#9E1C22]"
                      />
                      <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-2">
                        Start A Project
                      </p>
                      <h3 className="text-xl font-bold text-[#171717] leading-snug">
                        Ready to Get Started?
                      </h3>
                      <p className="text-xs sm:text-sm text-[#62605B] leading-relaxed mt-2 mb-5">
                        Discuss your vision with our architects and receive a
                        tailored consultation plan.
                      </p>
                      <Link
                        to="/contact"
                        className="w-full py-3 px-5 rounded-xl bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs sm:text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-8px_rgba(158,28,34,0.45)] transition-colors group"
                      >
                        <span>Request Consultation</span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Related Real Projects Strip (Using Actual Portfolio Photography) */}
          {relatedProjects.length > 0 && (
            <section className="relative py-14 sm:py-16 lg:py-20 bg-[#F2EFEA] border-t border-[#E5E0D8]">
              <div className="container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-2">
                      Selected Works
                    </p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#171717]">
                      Related{" "}
                      <span
                        className="italic font-bold text-[#9E1C22]"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        Projects.
                      </span>
                    </h2>
                  </div>

                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#9E1C22] border-b border-[#171717] hover:border-[#9E1C22] pb-1 transition-colors group w-fit"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedProjects.map((project, idx) => (
                    <Link
                      key={project._id || project.slug || idx}
                      to={`/project/${project.slug}`}
                      className="group relative h-[320px] sm:h-[340px] overflow-hidden bg-[#292A2D] border border-[#D8D3C9] hover:border-[#E51B23]/80 shadow-[0_14px_34px_-22px_rgba(28,25,23,0.2)] hover:shadow-[0_22px_44px_-20px_rgba(28,25,23,0.32)] transition-all duration-300 block"
                    >
                      <img
                        src={
                          project.mainImageUrl || project.otherImages?.[0] || ""
                        }
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/28 to-black/10" />

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t border-l border-white/50 group-hover:border-[#ef1c24] transition-colors"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t border-r border-white/50 group-hover:border-[#ef1c24] transition-colors"
                      />

                      <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.16em] text-white/90 bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ef1c24]" />
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {project.category && (
                          <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-white/90 bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-1">
                            {project.category}
                          </span>
                        )}
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-lg sm:text-xl font-bold text-white leading-tight line-clamp-2">
                            {project.title}
                          </h3>
                          {project.location && (
                            <p className="flex items-center gap-1.5 mt-1.5 text-xs text-gray-300">
                              <MapPin
                                size={12}
                                className="text-[#ef1c24] shrink-0"
                              />
                              <span className="truncate">{project.location}</span>
                            </p>
                          )}
                        </div>
                        <span className="w-10 h-10 rounded-full shrink-0 border border-white/40 bg-black/35 backdrop-blur-md text-white flex items-center justify-center transition-all group-hover:bg-[#e61922] group-hover:border-[#e61922]">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ef1c24] group-hover:w-full transition-all duration-500"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        /* ==================== ALL SERVICES LISTING VIEW ==================== */
        <section className="relative py-14 md:py-18 lg:py-22">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={GRID_STYLE}
          />

          <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            {/* Editorial Index Bar */}
            <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3.5 mb-8">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block w-8 h-[2px] bg-[#9E1C22]"
                  aria-hidden="true"
                />
                <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
                  Our Expertise
                </span>
              </div>
              <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
                {String(services.length).padStart(2, "0")} DISCIPLINES
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
              <Reveal variant="up" delay={40}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-[#171717] leading-[1.08]">
                  Comprehensive Architectural{" "}
                  <span
                    className="italic font-bold text-[#9E1C22]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Services.
                  </span>
                </h2>
              </Reveal>
              <Reveal variant="up" delay={90}>
                <p className="text-sm sm:text-base text-[#62605B] max-w-md leading-relaxed">
                  End-to-end architectural solutions tailored to your vision,
                  from concept drawings to final execution.
                </p>
              </Reveal>
            </div>

            {/* Balanced Zero-Gap Bento Services Grid (5 items -> 3 on top + 2 wide bottom) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {services.map((service, idx) => {
                const spanClass =
                  services.length === 5 && idx >= 3
                    ? "lg:col-span-3"
                    : "lg:col-span-2";
                return (
                  <Reveal
                    key={service.id}
                    variant="up"
                    delay={Math.min((idx % 3) * 80, 180)}
                    duration={680}
                    className={spanClass}
                  >
                    <Link
                      to={`/services/${service.id}`}
                      className="group relative h-full flex flex-col bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22]/50 p-2.5 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.16)] hover:shadow-[0_24px_48px_-20px_rgba(28,25,23,0.24)] hover:-translate-y-1.5 transition-all duration-500 overflow-hidden"
                    >
                      {/* Service Image */}
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#1C1917]">
                        <img
                          src={service.image}
                          alt={service.title}
                          loading={idx < 3 ? "eager" : "lazy"}
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-white/75 group-hover:border-[#E51B23] transition-colors"
                        />
                        <span className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-[10px] font-mono tracking-wider text-white">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-grow justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2.5">
                            <span className="w-9 h-9 rounded-lg bg-[#F4EBEB] text-[#9E1C22] flex items-center justify-center shrink-0 [&>svg]:w-[18px] [&>svg]:h-[18px] [&>svg]:mb-0">
                              {service.icon}
                            </span>
                            <h3 className="text-lg sm:text-xl font-bold text-[#171717] group-hover:text-[#9E1C22] leading-snug transition-colors">
                              {service.title}
                            </h3>
                          </div>
                          <p className="text-sm text-[#62605B] leading-relaxed">
                            {service.shortDesc}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#ECE7DF] flex items-center justify-between text-xs font-semibold tracking-[0.12em] uppercase text-[#171717] group-hover:text-[#9E1C22] transition-colors">
                          <span>Explore Service</span>
                          <ArrowUpRight
                            size={15}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#9E1C22] group-hover:w-full transition-all duration-500"
                      />
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            {/* Minimal Closing CTA */}
            <div className="mt-14 pt-10 border-t border-[#E5E0D8] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1.5">
                  Custom Architecture
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#171717]">
                  Need a tailored{" "}
                  <span
                    className="italic font-bold text-[#9E1C22]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    solution?
                  </span>
                </h3>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-[0_12px_24px_-8px_rgba(158,28,34,0.42)] transition-colors group w-fit"
              >
                <span>Contact Us Today</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
