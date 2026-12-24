import React, { useEffect, useMemo } from "react";
import { Clock, ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogData } from "../redux/dataSlice";
import localBlogData from "../Data/BlogData";
import Reveal from "./Reveal";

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

export default function BlogSection() {
  const dispatch = useDispatch();
  const { blogData } = useSelector((state) => state.data);

  useEffect(() => {
    if (!Array.isArray(blogData) || blogData.length === 0) {
      dispatch(fetchBlogData());
    }
  }, [dispatch, blogData]);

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
      readTime: post.readTime || "",
      excerpt: stripHtml(post.description),
    }));
  }, [blogData]);

  return (
    <section
      aria-label="Recent Articles"
      className="relative bg-[#F2EFEA] text-[#171717] py-16 md:py-20 lg:py-24 border-t border-[#D8D4CD]/80 overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Subtle Light Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={GRID_STYLE}
      />

      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Top Editorial Index Bar */}
        <Reveal variant="fade" duration={600}>
          <div className="flex items-center justify-between border-b border-[#D8D4CD] pb-3.5 mb-8 lg:mb-10">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#B6242B]"
                aria-hidden="true"
              />
              <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
                Journal &amp; Insights
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
              08 / RECENT ARTICLES
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#171717] leading-[1.08]">
              Recent{" "}
              <span
                className="italic text-[#B6242B]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Articles.
              </span>
            </h2>
            <p className="text-[#62605B] text-sm sm:text-base mt-3 max-w-xl leading-relaxed">
              Discover expert thoughts, spatial design guides, and project
              highlights from our architectural journal.
            </p>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#171717] hover:text-[#B6242B] border-b border-[#171717] hover:border-[#B6242B] pb-1.5 transition-colors group shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        {/* Clean Light 3-Column Editorial Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <Reveal
              key={post.id}
              variant="up"
              delay={Math.min((idx % 3) * 90, 240)}
              duration={700}
              className="h-full"
            >
              <Link
                to={`/blog-detail/${post.slug}`}
                className="group relative h-full flex flex-col rounded-xl bg-white border border-[#D8D4CD]/80 hover:border-[#B6242B]/50 shadow-[0_8px_28px_rgba(28,25,23,0.05)] hover:shadow-[0_18px_42px_rgba(28,25,23,0.12)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
              >
                {/* Image Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                  {/* Corner Blueprint L-Ticks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-white/70 group-hover:border-[#E51B23] group-hover:w-5 group-hover:h-5 transition-all duration-300"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t-[1.5px] border-r-[1.5px] border-white/70 group-hover:border-[#E51B23] group-hover:w-5 group-hover:h-5 transition-all duration-300"
                  />

                  {/* Category Badge */}
                  <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#171717] bg-white/92 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B6242B]" />
                    {post.category}
                  </span>

                  {/* Top-Right Hover Arrow */}
                  <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#171717] group-hover:bg-[#B6242B] group-hover:text-white flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                {/* Article Content */}
                <div className="relative z-10 flex flex-col flex-grow p-6">
                  {/* Meta Row */}
                  <div className="flex items-center justify-between gap-3 text-xs text-[#82796E] mb-3">
                    {post.dateLabel && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} className="text-[#B6242B]" />
                        {post.dateLabel}
                      </span>
                    )}
                    {post.readTime && (
                      <span className="inline-flex items-center gap-1">
                        <BookOpen size={12} />
                        {post.readTime}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg xl:text-[1.15rem] font-bold text-[#171717] group-hover:text-[#B6242B] leading-snug tracking-tight line-clamp-2 mb-2.5 transition-colors duration-300">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-[#62605B] leading-relaxed line-clamp-3 mb-5 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Footer Action */}
                  <div className="pt-4 border-t border-[#E7E3DC] flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#171717] group-hover:text-[#B6242B] transition-colors">
                      <span>Read Article</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                    <span className="text-[11px] font-mono text-[#A8A29E]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Bottom Sliding Crimson Hairline */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#B6242B] group-hover:w-full transition-all duration-500"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
