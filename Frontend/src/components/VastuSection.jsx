import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ==================== SERVICE IMAGES ====================

import architectureImg from "../assets/vastu-section/vast1.jpg";
import interiorImg from "../assets/vastu-section/vast2.jpg";
import urbanPlanningImg from "../assets/vastu-section/vast3.jpg";
import consultancyImg from "../assets/vastu-section/vast4.jpg";
import projectManagementImg from "../assets/vastu-section/vast5.jpg";
import visualizationImg from "../assets/vastu-section/vast6.jpg";

// ==================== REGISTER GSAP ====================

gsap.registerPlugin(ScrollTrigger);

// ==================== SERVICE DATA ====================

const SERVICES = [
  {
    title: "Architecture Design",
    category: "Architecture",
    image: architectureImg,
    path: "/services/architectural-consultant",
  },
  {
    title: "Interior Design",
    category: "Interiors",
    image: interiorImg,
    path: "/services/interior-design",
  },
  {
    title: "Urban Planning",
    category: "Planning",
    image: urbanPlanningImg,
    path: "/services/urban-planning",
  },
  {
    title: "Consultancy",
    category: "Consultancy",
    image: consultancyImg,
    path: "/services/engineering-services",
  },
  {
    title: "Project Management",
    category: "Management",
    image: projectManagementImg,
    path: "/services/project-management",
  },
  {
    title: "3D Visualization",
    category: "Visualization",
    image: visualizationImg,
    path: "/services/architectural-consultant",
  },
];

const formatNumber = (number) =>
  String(number).padStart(2, "0");

// ==================== MAIN COMPONENT ====================

export default function VastuSection() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const cursorActiveRef = useRef(false);
  const rafRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const didDragRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isDragging, setIsDragging] = useState(false);

  const maxIndex = Math.max(
    0,
    SERVICES.length - visibleCount
  );

  const progress =
    ((activeIndex + visibleCount) / SERVICES.length) * 100;

  // ==================== RESPONSIVE SLIDER ====================

  useEffect(() => {
    const updateLayout = () => {
      let count = 3;

      if (window.innerWidth < 640) {
        count = 1;
      } else if (window.innerWidth < 1024) {
        count = 2;
      }

      setVisibleCount(count);

      const slider = sliderRef.current;

      if (!slider) return;

      const firstCard = slider.children[0];
      const secondCard = slider.children[1];

      if (firstCard && secondCard) {
        const step =
          secondCard.offsetLeft - firstCard.offsetLeft;

        if (step <= 0) return;

        const index = Math.round(
          slider.scrollLeft / step
        );

        setActiveIndex(
          Math.max(
            0,
            Math.min(index, SERVICES.length - count)
          )
        );
      }
    };

    updateLayout();

    window.addEventListener("resize", updateLayout);

    return () => {
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

  // ==================== SMOOTH CURSOR & DRAG HORIZONTAL SCROLL ====================

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    currentScrollRef.current = slider.scrollLeft;
    targetScrollRef.current = slider.scrollLeft;

    const tick = () => {
      if (cursorActiveRef.current && !isDraggingRef.current) {
        const diff = targetScrollRef.current - currentScrollRef.current;
        if (Math.abs(diff) > 0.35) {
          currentScrollRef.current += diff * 0.08;
          slider.scrollLeft = currentScrollRef.current;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleSliderMouseMove = (e) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) return;

    if (isDraggingRef.current) {
      const dx = e.clientX - dragStartXRef.current;
      if (Math.abs(dx) > 5) didDragRef.current = true;
      const next = Math.max(0, Math.min(maxScroll, dragStartScrollRef.current - dx));
      slider.scrollLeft = next;
      currentScrollRef.current = next;
      targetScrollRef.current = next;
      return;
    }

    const rect = slider.getBoundingClientRect();
    // Map cursor across middle 76% so both ends are effortless to reach
    const raw = (e.clientX - rect.left) / rect.width;
    const clamped = Math.max(0, Math.min(1, (raw - 0.12) / 0.76));

    if (!cursorActiveRef.current) {
      currentScrollRef.current = slider.scrollLeft;
      cursorActiveRef.current = true;
    }
    targetScrollRef.current = clamped * maxScroll;
  };

  const handleSliderMouseLeave = () => {
    cursorActiveRef.current = false;
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsDragging(false);
    }
  };

  const handleSliderMouseDown = (e) => {
    const slider = sliderRef.current;
    if (!slider) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = slider.scrollLeft;
    setIsDragging(true);
  };

  const handleSliderMouseUp = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const handleCardClick = (e) => {
    if (didDragRef.current) {
      e.preventDefault();
      didDragRef.current = false;
    }
  };

  // ==================== CAROUSEL NAVIGATION ====================

  const goToSlide = (index) => {
    const slider = sliderRef.current;

    if (!slider) return;

    cursorActiveRef.current = false;

    const nextIndex = Math.max(
      0,
      Math.min(index, maxIndex)
    );

    const firstCard = slider.children[0];
    const targetCard = slider.children[nextIndex];

    if (!firstCard || !targetCard) return;

    const nextLeft = targetCard.offsetLeft - firstCard.offsetLeft;
    currentScrollRef.current = nextLeft;
    targetScrollRef.current = nextLeft;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    slider.scrollTo({
      left: nextLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const firstCard = slider.children[0];
    const secondCard = slider.children[1];

    if (!firstCard || !secondCard) return;

    const step =
      secondCard.offsetLeft - firstCard.offsetLeft;

    if (step <= 0) return;

    const index = Math.round(
      slider.scrollLeft / step
    );

    setActiveIndex(
      Math.max(0, Math.min(index, maxIndex))
    );
  };

  // ==================== GSAP ANIMATIONS ====================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {

          // Header reveal

          gsap.fromTo(
            "[data-service-header]",
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );

          // Architectural divider reveal

          gsap.fromTo(
            "[data-service-divider]",
            {
              scaleX: 0,
              transformOrigin: "left center",
            },
            {
              scaleX: 1,
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );

          // Alternate masked image reveal

          const cards = gsap.utils.toArray(
            "[data-service-card]"
          );

          cards.forEach((card, index) => {
  const image = card.querySelector("[data-service-image]");
  const content = card.querySelector("[data-service-content]");

  if (!image || !content) return;

  const isEven = index % 2 === 0;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: sliderRef.current,
      start: "top 85%",
      toggleActions: "play none none reset",
    },
    delay: (index % 3) * 0.18,
  });

  // Alternate direction image reveal

  timeline.fromTo(
    image,
    {
      clipPath: isEven
        ? "inset(100% 0% 0% 0%)"
        : "inset(0% 0% 100% 0%)",

      y: isEven ? 35 : -35,
    },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      y: 0,
      duration: 1.5,
      ease: "power3.inOut",
    }
  );

  // Service title reveal

  timeline.fromTo(
    content,
    {
      y: 25,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: "power3.out",
    },
    "-=0.4"
  );
});

        }, sectionRef);

        return () => ctx.revert();
      }
    );

    // ==================== DESKTOP PARALLAX ====================

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {

          gsap.utils
            .toArray("[data-service-parallax]")
            .forEach((image) => {
              gsap.fromTo(
                image,
                {
                  yPercent: -3,
                },
                {
                  yPercent: 3,
                  ease: "none",
                  scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.2,
                  },
                }
              );
            });

        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  // ==================== SECTION UI ====================

  return (
    <section
      ref={sectionRef}
      aria-label="Comprehensive Architectural Services"
      className="
        relative overflow-hidden
        bg-white text-[#171717]
        py-8 md:py-10 lg:py-10
        border-t border-[#E5E5E5]
      "
    >
      <div className="container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">

        {/* ==================== TOP LABEL ==================== */}

        <div
          data-service-header
          className="flex items-center justify-between gap-4 pb-3"
        >
          <div className="flex items-center gap-3">
            <span className="block h-[2px] w-8 bg-[#C81018]" />

            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.22em] text-[#62666D] uppercase">
              Our Expertise
            </span>
          </div>

          <span className="text-[10px] sm:text-xs tracking-[0.16em] text-[#71717A]">
            03 / SERVICES
          </span>
        </div>

        {/* ==================== DIVIDER ==================== */}

        <div
          data-service-divider
          className="h-px w-full bg-[#E5E5E5]"
        />

        {/* ==================== HEADING AREA ==================== */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pt-5 lg:pt-5 mb-6 lg:mb-6">

          {/* Left Heading */}

          <div
            data-service-header
            className="lg:col-span-8"
          >
            <h2
              style={{
                fontFamily: "'Manrope', sans-serif",
              }}
              className="
                text-[32px] sm:text-[42px]
                lg:text-[48px] xl:text-[56px]
                font-semibold leading-[1.12]
                tracking-[-0.045em]
              "
            >
              Comprehensive
              <br className="hidden sm:block" />
              {" "}Architectural{" "}

              <span
                style={{
                  fontFamily:
                    "'Cormorant Garamond', Georgia, serif",
                }}
                className="italic font-medium text-[#C81018]"
              >
                Services.
              </span>
            </h2>
          </div>

          {/* Right Description */}

          <div
            data-service-header
            className="lg:col-span-4 lg:pb-1"
          >
            <p className="max-w-[360px] text-sm sm:text-base leading-[1.8] text-[#62666D]">
              From concept to completion, we deliver
              innovative designs and engineering solutions.
            </p>

            <Link
              to="/services"
              className="
                group inline-flex items-center gap-3 mt-5
                text-[11px] font-semibold uppercase
                tracking-[0.14em] text-[#C81018]
              "
            >
              <span className="relative">
                Explore Services

                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#C81018] transition-all duration-300 group-hover:w-full" />
              </span>

              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </Link>
          </div>
        </div>

        {/* ==================== SERVICES GALLERY ==================== */}

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          onMouseMove={handleSliderMouseMove}
          onMouseLeave={handleSliderMouseLeave}
          onMouseDown={handleSliderMouseDown}
          onMouseUp={handleSliderMouseUp}
          aria-label="Architectural services gallery"
          className={`
            relative flex items-start gap-6
            pb-2 lg:pb-11
            overflow-x-auto snap-x snap-mandatory lg:snap-none
            select-none
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            ${isDragging ? "cursor-grabbing" : "lg:cursor-grab"}
          `}
        >
          {SERVICES.map((service, index) => {
            const isCenterCard =
              visibleCount === 3 && index === activeIndex + 1;

            return (
              <article
                key={service.title}
                data-service-card
                style={{
                  transform: isCenterCard
                    ? "translateY(40px)"
                    : "translateY(0)",
                }}
                className="
                  shrink-0 snap-start
                  w-full
                  sm:w-[calc((100%-24px)/2)]
                  lg:w-[calc((100%-48px)/3)]
                  motion-safe:transition-transform
                  motion-safe:duration-700
                  motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]
                "
              >
              <Link
                to={service.path}
                onClick={handleCardClick}
                draggable={false}
                className="group block"
              >

                {/* Service Image */}

                <div
                  data-service-image
                  className="
                    relative overflow-hidden
                    bg-[#F0F0F0]
                    h-[260px] sm:h-[290px] xl:h-[320px]
                  "
                >
                  <div
                    data-service-parallax={
                      index % 3 === 1 ? "" : undefined
                    }
                    className="absolute inset-0"
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      className="
                        h-full w-full object-cover
                        scale-[1.08]
                        transition-transform
                        duration-700 ease-out
                        motion-safe:group-hover:scale-[1.14]
                      "
                    />
                  </div>
                </div>

                {/* Service Content */}

                <div
                  data-service-content
                  className="pt-3 pb-3 border-b border-[#DADDE1]"
                >

                  {/* Service Number & Category */}

                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="text-[11px] font-semibold text-[#C81018]">
                      {formatNumber(index + 1)}
                    </span>

                    <span className="w-4 h-px bg-[#BDBDBD]" />

                    <span className="text-[10px] uppercase tracking-[0.17em] text-[#71717A]">
                      {service.category}
                    </span>
                  </div>

                  {/* Service Title & Arrow */}

                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className="
                        text-lg xl:text-[22px]
                        font-medium tracking-[-0.025em]
                        transition-colors duration-300
                        group-hover:text-[#C81018]
                      "
                    >
                      {service.title}
                    </h3>

                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.5}
                      className="
                        shrink-0 text-[#C81018]
                        transition-transform duration-300
                        group-hover:translate-x-1
                        group-hover:-translate-y-1
                      "
                    />
                  </div>
                </div>
              </Link>
            </article>
            );
          })}
        </div>

        {/* ==================== CAROUSEL CONTROLS ==================== */}

        <div className="flex items-center gap-5 sm:gap-8 mt-4 lg:mt-4">

          {/* Current Index */}

          <div
            aria-live="polite"
            className="flex items-center gap-2 shrink-0 text-xs font-medium tracking-wider"
          >
            <span className="text-[#171717]">
              {formatNumber(activeIndex + 1)}
            </span>

            <span className="text-[#B5B5B5]">
              /
            </span>

            <span className="text-[#71717A]">
              {formatNumber(SERVICES.length)}
            </span>
          </div>

          {/* Progress Bar */}

          <div className="relative flex-1 h-[2px] bg-[#E5E5E5] overflow-hidden">
            <div
              className="
                absolute left-0 top-0 h-full
                bg-[#C81018]
                transition-all duration-500 ease-out
              "
              style={{
                width: `${Math.min(progress, 100)}%`,
              }}
            />
          </div>

          {/* Navigation Arrows */}

          <div className="flex items-center gap-2.5">

            {/* Previous Button */}

            <button
              type="button"
              aria-label="Previous services"
              disabled={activeIndex === 0}
              onClick={() => goToSlide(activeIndex - 1)}
              className="
                w-11 h-11 sm:w-12 sm:h-12
                rounded-full border border-[#DADDE1]
                flex items-center justify-center
                text-[#171717]
                transition-all duration-300
                hover:bg-[#171717] hover:text-white
                disabled:opacity-30
                disabled:cursor-not-allowed
                disabled:hover:bg-transparent
                disabled:hover:text-[#171717]
              "
            >
              <ArrowLeft
                size={19}
                strokeWidth={1.6}
              />
            </button>

            {/* Next Button */}

            <button
              type="button"
              aria-label="Next services"
              disabled={activeIndex >= maxIndex}
              onClick={() => goToSlide(activeIndex + 1)}
              className="
                w-11 h-11 sm:w-12 sm:h-12
                rounded-full bg-[#C81018]
                flex items-center justify-center
                text-white
                transition-all duration-300
                hover:bg-[#A50D14]
                disabled:opacity-30
                disabled:cursor-not-allowed
              "
            >
              <ArrowRight
                size={19}
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}