import React, { useEffect, useMemo } from "react";
import { Clock, ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogData } from "../redux/dataSlice";
import localBlogData from "../Data/BlogData";
import Reveal from "./Reveal";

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

  // Use live API articles when present, otherwise fall back gracefully to local BlogData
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
      className="relative bg-[#09090b] text-white py-16 md:py-20 lg:py-24 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Background Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.75) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[10%] w-[400px] h-[300px] rounded-full bg-[#e61922]/[0.07] blur-[130px]"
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
                Journal &amp; Insights
              </span>
            </div>
            <span className="text-xs font-mono tracking-[0.16em] text-white/35">
              08 / RECENT ARTICLES
            </span>
          </div>
        </Reveal>

        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <Reveal variant="up" delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
              Recent <span className="text-[#ef1c24]">Articles</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-3 max-w-xl leading-relaxed">
              Discover expert thoughts, spatial design guides, and project
              highlights from our architectural journal.
            </p>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-white hover:text-[#ef1c24] border-b border-white/30 hover:border-[#ef1c24] pb-1.5 transition-colors group shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        {/* Premium 3-Column Editorial Article Grid */}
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
                className="group relative h-full flex flex-col bg-white/[0.025] border border-white/10 hover:border-[#ef1c24]/50 hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
              >
                {/* Smooth Crimson Hover Wash */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#e61922]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Image Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121216]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Corner Blueprint L-Ticks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-white/60 group-hover:border-[#ef1c24] group-hover:w-5 group-hover:h-5 transition-all duration-300"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-white/60 group-hover:border-[#ef1c24] group-hover:w-5 group-hover:h-5 transition-all duration-300"
                  />

                  {/* Category Badge */}
                  <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-white bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ef1c24]" />
                    {post.category}
                  </span>

                  {/* Top-Right Hover Arrow */}
                  <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/25 group-hover:bg-[#e61922] group-hover:border-[#e61922] text-white flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                {/* Article Content */}
                <div className="relative z-10 flex flex-col flex-grow p-6">
                  {/* Meta Row */}
                  <div className="flex items-center justify-between gap-3 text-xs text-gray-400 mb-3">
                    {post.dateLabel && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} className="text-[#ef1c24]" />
                        {post.dateLabel}
                      </span>
                    )}
                    {post.readTime && (
                      <span className="inline-flex items-center gap-1 text-gray-500">
                        <BookOpen size={12} />
                        {post.readTime}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg xl:text-xl font-bold text-white group-hover:text-[#ff4d54] leading-snug tracking-tight line-clamp-2 mb-3 transition-colors duration-300">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-gray-400 group-hover:text-gray-300 leading-relaxed line-clamp-3 mb-5 flex-grow transition-colors duration-300">
                    {post.excerpt}
                  </p>

                  {/* Footer Action */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-white group-hover:text-[#ef1c24] transition-colors">
                      <span>Read Article</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                    <span className="text-[11px] font-mono text-white/30">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Bottom Sliding Red Hairline */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ef1c24] group-hover:w-full transition-all duration-500"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
