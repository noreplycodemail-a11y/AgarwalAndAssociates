import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Calendar, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogData } from "../redux/dataSlice";
import localBlogData from "../Data/BlogData";
import Reveal from "./Reveal";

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

  const trackRef = useRef(null);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const directionRef = useRef(1);

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeDot, setActiveDot] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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
      readTime: post.readTime || "6 min read",
    }));
  }, [blogData]);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    if (maxScroll > 0) {
      const progress = el.scrollLeft / maxScroll;
      setActiveDot(Math.min(2, Math.round(progress * 2)));
    } else {
      setActiveDot(0);
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, posts.length]);

  // Smooth ping-pong auto-slide (right -> left -> right), pauses on hover/drag
  useEffect(() => {
    if (isPaused || posts.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = setInterval(() => {
      const el = trackRef.current;
      if (!el || isDraggingRef.current) return;

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      if (maxScroll <= 10) return;

      if (directionRef.current === 1 && el.scrollLeft >= maxScroll - 8) {
        directionRef.current = -1;
      } else if (directionRef.current === -1 && el.scrollLeft <= 8) {
        directionRef.current = 1;
      }

      const card = el.querySelector("[data-article-slide]");
      const step = card ? card.getBoundingClientRect().width + 28 : 380;
      const target = Math.max(
        0,
        Math.min(maxScroll, el.scrollLeft + directionRef.current * step)
      );

      el.scrollTo({ left: target, behavior: "smooth" });
    }, 3400);

    return () => clearInterval(interval);
  }, [isPaused, posts.length]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    directionRef.current = direction;
    const card = el.querySelector("[data-article-slide]");
    const step = card ? card.getBoundingClientRect().width + 28 : 380;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToDot = (dotIdx) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({ left: (dotIdx / 2) * maxScroll, behavior: "smooth" });
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 || !trackRef.current) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    startXRef.current = e.clientX;
    scrollStartRef.current = trackRef.current.scrollLeft;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) {
      didDragRef.current = true;
    }
    trackRef.current.scrollLeft = scrollStartRef.current - dx;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleLinkClick = (e) => {
    if (didDragRef.current) {
      e.preventDefault();
      didDragRef.current = false;
    }
  };

  return (
    <section
      aria-label="Recent Articles"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        isDraggingRef.current = false;
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative bg-[#F9F7F3] text-[#171717] py-16 md:py-20 lg:py-24 border-t border-[#E5E0D8] overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <div className="relative z-10 w-full max-w-[1480px] mx-auto pl-5 sm:pl-8 lg:pl-12 xl:pl-14 pr-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT: Editorial Intro & Circular Arrows */}
          <div className="lg:col-span-3 pr-5 sm:pr-8 lg:pr-4 flex flex-col justify-center">
            <Reveal variant="up" delay={40}>
              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.2em] uppercase mb-3">
                <span className="text-[#C4161C]">OUR</span>{" "}
                <span className="text-[#171717]">INSIGHTS</span>
              </p>

              <h2
                className="text-4xl sm:text-5xl xl:text-[3.4rem] font-bold tracking-[-0.02em] leading-[0.98]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                <span className="block text-[#171717]">Recent</span>
                <span className="block text-[#C4161C]">Articles.</span>
              </h2>

              <p className="text-sm text-[#57534E] leading-relaxed mt-4 max-w-[235px]">
                Explore the latest articles, ideas and architecture insights
                from our studio.
              </p>

              {/* Circular Prev / Next Controls */}
              <div className="flex items-center gap-3.5 mt-7">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  disabled={!canPrev}
                  aria-label="Previous articles"
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
                    canPrev
                      ? "bg-[#E9E5DD] text-[#171717] hover:bg-[#171717] hover:text-white cursor-pointer shadow-sm"
                      : "bg-[#EFECE6] text-[#B8B2A8] cursor-not-allowed"
                  }`}
                >
                  <ArrowLeft size={17} strokeWidth={1.9} />
                </button>

                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  disabled={!canNext}
                  aria-label="Next articles"
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
                    canNext
                      ? "bg-[#C4161C] text-white hover:bg-[#9E1C22] cursor-pointer shadow-[0_10px_22px_-6px_rgba(196,22,28,0.5)]"
                      : "bg-[#EFECE6] text-[#B8B2A8] cursor-not-allowed"
                  }`}
                >
                  <ArrowRight size={17} strokeWidth={1.9} />
                </button>
              </div>

              {/* Subtle View All Link */}
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 mt-6 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#78716C] hover:text-[#C4161C] transition-colors group w-fit"
              >
                <span>View All Articles</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>

          {/* RIGHT: Slanted Parallelogram Horizontal Article Carousel */}
          <div className="lg:col-span-9 relative min-w-0">
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="flex gap-7 overflow-x-auto py-5 pl-6 sm:pl-9 pr-16 sm:pr-28 snap-x snap-mandatory lg:snap-none cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {posts.map((post, idx) => (
                <div
                  key={post.id}
                  data-article-slide
                  className="shrink-0 w-[290px] sm:w-[330px] xl:w-[360px] snap-start group"
                >
                  <Link
                    to={`/blog-detail/${post.slug}`}
                    onClick={handleLinkClick}
                    draggable={false}
                    className="relative block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5"
                  >
                    {/* Subtle Left Offset Slanted Depth Plate */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-2.5 top-3.5 bottom-1 right-2.5 rounded-[22px] bg-[#E3DFD7] transition-all duration-500 group-hover:-left-3 group-hover:bg-[#9E1C22]/18"
                      style={{ transform: "skewX(-12deg)" }}
                    />

                    {/* Main Skewed Parallelogram Card Shell */}
                    <div
                      className="relative rounded-[22px] overflow-hidden bg-white shadow-[0_18px_40px_-20px_rgba(28,25,23,0.18)] group-hover:shadow-[0_26px_48px_-18px_rgba(28,25,23,0.26)] transition-shadow duration-500"
                      style={{ transform: "skewX(-12deg)" }}
                    >
                      {/* Top Architectural Image Area (Counter-Skewed so photo stays straight) */}
                      <div className="relative h-[205px] sm:h-[225px] xl:h-[238px] w-full overflow-hidden bg-[#1C1917]">
                        <div
                          className="absolute inset-0"
                          style={{ transform: "skewX(12deg)" }}
                        >
                          <img
                            src={post.image}
                            alt={post.title}
                            loading={idx < 3 ? "eager" : "lazy"}
                            draggable={false}
                            className="w-full h-full object-cover scale-[1.26] group-hover:scale-[1.34] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          />
                        </div>
                        {/* Soft dark-crimson hover wash */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-[#9E1C22]/35 transition-colors duration-500" />
                      </div>

                      {/* Overlapping White Caption Panel (Slanted edges, upright inner text) */}
                      <div className="relative z-10 -mt-9 bg-white rounded-tl-[20px] pt-5 pb-5 pl-6 pr-6 sm:pl-7 sm:pr-7 min-h-[126px] flex flex-col justify-between">
                        {/* Counter-skewed upright content */}
                        <div style={{ transform: "skewX(12deg)" }} className="pl-1 pr-2">
                          {/* Meta Row */}
                          <div className="flex items-center gap-2 text-[11px] sm:text-xs text-[#6B665F] mb-2">
                            <Calendar
                              size={12}
                              className="text-[#82796E] shrink-0"
                            />
                            <span className="truncate">{post.dateLabel}</span>
                            <span className="text-[#C8C2B8]">·</span>
                            <span className="whitespace-nowrap">
                              {post.readTime}
                            </span>
                          </div>

                          {/* Article Title */}
                          <h3 className="text-[15.5px] sm:text-[17px] font-bold text-[#171717] group-hover:text-[#C4161C] leading-[1.3] tracking-[-0.015em] line-clamp-2 transition-colors duration-300">
                            {post.title}
                          </h3>

                          {/* Signature Short Crimson Accent Bar */}
                          <span
                            aria-hidden="true"
                            className="block w-10 h-[3px] rounded-full bg-[#C4161C] mt-3.5 transition-all duration-300 group-hover:w-16"
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {/* Right Soft Edge Fade + Subtle Interactive Slide Dots */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute top-0 right-0 bottom-0 w-24 xl:w-32 bg-gradient-to-l from-[#F9F7F3] via-[#F9F7F3]/75 to-transparent z-20"
            />
            <div className="hidden sm:flex items-center gap-1.5 absolute bottom-12 right-6 xl:right-8 z-30">
              {[0, 1, 2].map((dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => scrollToDot(dotIdx)}
                  aria-label={`Jump to articles group ${dotIdx + 1}`}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    activeDot === dotIdx
                      ? "w-2 h-2 bg-[#171717]"
                      : "w-1.5 h-1.5 bg-[#9E9890]/60 hover:bg-[#C4161C]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
