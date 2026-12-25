import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "../components/Breadcrumb";
import Reveal from "../components/Reveal";
import localBlogData from "../Data/BlogData";
import { fetchBlogData } from "../redux/dataSlice";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

function stripHtml(text = "") {
  if (!text) return "";
  if (typeof window === "undefined") {
    return String(text).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  const parsed = new DOMParser().parseFromString(String(text), "text/html");
  return (parsed.body.textContent || "").replace(/\s+/g, " ").trim();
}

function formatDate(rawDate) {
  if (!rawDate) return "";
  const dt = new Date(rawDate);
  if (Number.isNaN(dt.getTime())) return String(rawDate);
  return dt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getGridSpanClass(idx, total) {
  if (total === 1) return "lg:col-span-6";
  if (total === 2) return "lg:col-span-3";
  if (total === 4) return "lg:col-span-3";
  const rem = total % 3;
  if (rem === 2 && idx >= total - 2) return "lg:col-span-3";
  if (rem === 1 && idx >= total - 4) return "lg:col-span-3";
  return "lg:col-span-2";
}

export default function BlogPage() {
  const dispatch = useDispatch();
  const { blogData } = useSelector((state) => state.data);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    if (!Array.isArray(blogData) || blogData.length === 0) {
      dispatch(fetchBlogData());
    }
  }, [dispatch, blogData]);

  // Always show live API blogs when available, otherwise graceful instant fallback to 6 curated local articles
  const posts = useMemo(() => {
    const source =
      Array.isArray(blogData) && blogData.length > 0 ? blogData : localBlogData;
    return source.slice(0, 6).map((post, idx) => ({
      id: post._id || post.id || post.slug || idx,
      title: post.title,
      slug: post.slug,
      category: post.category || "Architecture",
      image: post.imageUrl || post.image || "",
      dateLabel: formatDate(post.updatedAt || post.createdAt || post.date),
      readTime: post.readTime || "6 min read",
      excerpt: stripHtml(post.description),
    }));
  }, [blogData]);

  const categories = useMemo(() => {
    const unique = new Set(posts.map((p) => p.category));
    return ["All", ...Array.from(unique)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  const featuredPost = filteredPosts[0] || null;
  const gridPosts = filteredPosts.slice(1);

  return (
    <div
      className="bg-[#F9F7F3] text-[#171717] min-h-screen overflow-x-clip"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Keep Dark Breadcrumb Banner so transparent white floating header stays sharp */}
      <Breadcrumb
        title="Studio Journal"
        items={[{ name: "Journal", path: "/blog" }]}
      />

      <section className="relative py-10 md:py-12 lg:py-14">
        {/* Subtle Architectural CAD Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* Clean Single-Line Category Filter Bar (No duplicate heading) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8D3C9] mb-10">
            <div className="flex flex-nowrap items-center gap-1 sm:gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-2.5 xl:px-3.5 py-2.5 text-[11px] xl:text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? "text-[#9E1C22]"
                        : "text-[#78716C] hover:text-[#171717]"
                    }`}
                  >
                    {cat}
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
            <span className="hidden sm:inline-block text-[11px] font-mono tracking-[0.16em] text-[#82796E] pb-2.5 shrink-0">
              {String(filteredPosts.length).padStart(2, "0")} ARTICLES
            </span>
          </div>

          {/* 01 / FEATURED MONOGRAPH SPREAD */}
          {featuredPost && (
            <Reveal variant="up" delay={40} className="mb-10 lg:mb-12">
              <Link
                to={`/blog-detail/${featuredPost.slug}`}
                className="group relative grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22]/50 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.16)] hover:shadow-[0_28px_60px_-24px_rgba(28,25,23,0.24)] overflow-hidden transition-all duration-500"
              >
                {/* Left Vertical Architectural Spine Stamp (Desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute left-0 top-0 bottom-0 w-10 bg-[#FAF8F5] border-r border-[#ECE7DF] items-center justify-center z-10"
                >
                  <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-mono tracking-[0.26em] uppercase text-[#82796E] group-hover:text-[#9E1C22] transition-colors">
                    ISSUE 01 &nbsp;·&nbsp; FEATURED STORY
                  </span>
                </div>

                {/* Image Side */}
                <div className="lg:col-span-7 lg:pl-10 p-3 sm:p-4 lg:p-5 lg:pr-0">
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#1C1917]">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#9E1C22]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-[2px] border-l-[2px] border-white/80 group-hover:border-[#E51B23] transition-colors"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-[2px] border-r-[2px] border-white/80 group-hover:border-[#E51B23] transition-colors"
                    />
                  </div>
                </div>

                {/* Editorial Copy Side */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-[#9E1C22]">
                        <span className="w-6 h-[2px] bg-[#9E1C22]" />
                        {featuredPost.category}
                      </span>
                      <span className="text-[11px] font-mono text-[#A8A29E]">
                        01 / {String(filteredPosts.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h2
                      className="text-2xl sm:text-3xl xl:text-[2.5rem] font-bold text-[#171717] group-hover:text-[#9E1C22] leading-[1.12] tracking-[-0.015em] transition-colors duration-300"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {featuredPost.title}
                    </h2>

                    <p className="text-sm sm:text-[15px] text-[#57534E] leading-[1.78] mt-4 line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  {/* Drafting Meta & Action */}
                  <div className="mt-8 pt-5 border-t border-[#ECE7DF] flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#78716C]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-[#9E1C22]" />
                        {featuredPost.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} className="text-[#9E1C22]" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9E1C22] group-hover:bg-[#171717] text-white text-xs font-semibold tracking-wide transition-colors shrink-0">
                      <span>Read</span>
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {/* 02–06 / UNIQUE NOTCHED "DRAFTING FOLIO" ARTICLE CARDS */}
          {gridPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7 lg:gap-8">
              {gridPosts.map((post, idx) => {
                const issueNum = String(idx + 2).padStart(2, "0");
                const spanClass = getGridSpanClass(idx, gridPosts.length);

                return (
                  <Reveal
                    key={post.id}
                    variant="up"
                    delay={Math.min((idx % 3) * 80, 200)}
                    duration={680}
                    className={spanClass}
                  >
                    <Link
                      to={`/blog-detail/${post.slug}`}
                      className="group relative block h-full"
                    >
                      {/* Offset Physical Folio Depth Layer (Shows on Hover) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#9E1C22]/12 translate-x-0 translate-y-0 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-400"
                      />

                      {/* Main Card */}
                      <article className="relative h-full flex flex-col bg-white rounded-2xl border border-[#E5E0D8] group-hover:border-[#9E1C22]/55 overflow-hidden shadow-[0_14px_34px_-24px_rgba(28,25,23,0.16)] transition-all duration-400 group-hover:-translate-y-1">
                        {/* Image Container */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917]">
                          <img
                            src={post.image}
                            alt={post.title}
                            loading={idx < 3 ? "eager" : "lazy"}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 group-hover:from-[#9E1C22]/45 transition-colors duration-500" />

                          {/* Top-Right Hover Expand Icon */}
                          <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/92 text-[#171717] group-hover:bg-[#9E1C22] group-hover:text-white flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                            <ArrowUpRight size={15} />
                          </span>

                          {/* Subtle Top-Left Blueprint Tick */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-white/75 group-hover:border-[#E51B23] transition-colors"
                          />
                        </div>

                        {/* Signature Cut-Out Notched Folio Tab rising into Photo */}
                        <div className="relative z-10 -mt-9 mr-8 sm:mr-10 bg-white rounded-tr-2xl pt-4 pl-5 pr-4 flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="w-[3px] h-6 bg-[#9E1C22] rounded-full shrink-0"
                          />
                          <div className="min-w-0 leading-tight">
                            <span className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22]">
                              ISSUE {issueNum}
                            </span>
                            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#57534E] truncate">
                              {post.category}
                            </span>
                          </div>
                        </div>

                        {/* Body Content */}
                        <div className="px-5 pt-3 pb-5 flex flex-col flex-grow justify-between">
                          <div>
                            <h3
                              className="text-xl sm:text-[1.45rem] font-bold text-[#171717] group-hover:text-[#9E1C22] leading-[1.2] tracking-[-0.01em] line-clamp-2 transition-colors duration-300"
                              style={{
                                fontFamily:
                                  "'Cormorant Garamond', Georgia, serif",
                              }}
                            >
                              {post.title}
                            </h3>

                            <p className="text-[13.5px] text-[#62605B] leading-relaxed line-clamp-2 mt-2.5">
                              {post.excerpt}
                            </p>
                          </div>

                          {/* Bottom Drafting Line Meta Footer */}
                          <div className="mt-5 pt-4 border-t border-[#ECE7DF] flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-[11px] text-[#82796E] min-w-0">
                              <span className="truncate">{post.dateLabel}</span>
                              <span className="text-[#D8D3C9]">·</span>
                              <span className="whitespace-nowrap">
                                {post.readTime}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#171717] group-hover:text-[#9E1C22] transition-colors shrink-0">
                              <span className="w-4 group-hover:w-8 h-px bg-[#9E1C22] transition-all duration-300" />
                              <span>Read</span>
                            </div>
                          </div>
                        </div>
                      </article>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
