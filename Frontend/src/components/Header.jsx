import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ChevronDown, Calendar, Menu } from "lucide-react";
import logoDark from "../assets/logo-removebg.png";
import logoLight from "../assets/logo-light.png";

export default function Header({ onOpenConsulting }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const progressRef = React.useRef(null);
  const location = useLocation();

  useEffect(() => {
    let rafId = null;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      setIsScrolled(scrollTop > 24);
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const toggleDropdown = (id) =>
    setOpenDropdown((prev) => (prev === id ? null : id));

  const navItems = [
    { name: "Home", path: "/" },
    {
      name: "About Us",
      path: "/about",
      id: "about",
      isDropdown: true,
      dropdownItems: [
        { name: "About Agarwal & Associates", path: "/about" },
        { name: "Our Team", path: "/about/our-team" },
      ],
    },
    {
      name: "Projects",
      path: "/projects",
      id: "projects",
      isDropdown: true,
      dropdownItems: [
        { name: "All Projects", path: "/projects" },
        { name: "Residential", path: "/projects?type=Residential" },
        { name: "Commercial", path: "/projects?type=Commercial" },
        { name: "Institutional", path: "/projects?type=Institutional" },
        { name: "Urban Planning", path: "/projects?type=Urban-Planning" },
      ],
    },
    {
      name: "Services",
      path: "/services",
      id: "services",
      isDropdown: true,
      dropdownItems: [
        {
          name: "Architectural Consultant",
          path: "/services/architectural-consultant",
        },
        { name: "Interior Design", path: "/services/interior-design" },
        { name: "Engineering Services", path: "/services/engineering-services" },
        { name: "Project Management", path: "/services/project-management" },
        { name: "Urban Planning", path: "/services/urban-planning" },
      ],
    },
    {
      name: "Gallery",
      path: "/gallery",
      id: "gallery",
      isDropdown: true,
      dropdownItems: [
        { name: "Photo Gallery", path: "/gallery?type=photo" },
        { name: "Event Gallery", path: "/gallery?type=event" },
      ],
    },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-gray-200 shadow-sm"
          : "bg-[#0a0a0c]/35 backdrop-blur-md border-white/10"
      }`}
    >
      <div className="container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="flex items-center justify-between h-[72px] lg:h-[78px] gap-6">
          {/* Logo + Architectural Wordmark */}
          <Link
            aria-label="Agarwal & Associates Home"
            to="/"
            className="flex items-center shrink-0 group"
          >
            <img
              src={isScrolled ? logoDark : logoLight}
              alt="Agarwal & Associates Logo"
              className="h-8 sm:h-9 lg:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span
              className={`mx-3 h-7 w-px transition-colors duration-300 ${
                isScrolled ? "bg-gray-300" : "bg-white/25"
              }`}
              aria-hidden="true"
            />
            <span
              className={`flex flex-col text-[11px] lg:text-[12px] font-bold tracking-[0.14em] leading-[1.2] transition-colors duration-300 ${
                isScrolled ? "text-gray-900" : "text-white"
              }`}
            >
              <span>AGARWAL &amp;</span>
              <span className={isScrolled ? "text-gray-600" : "text-gray-300"}>
                ASSOCIATES
              </span>
            </span>
          </Link>

          {/* Desktop Navigation — Clean Editorial Hairline Style (No Pill Box) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center h-full"
          >
            <ul className="flex items-center h-full gap-5 xl:gap-7">
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <li
                    key={item.name}
                    className="relative h-full flex items-center group"
                    onMouseEnter={() =>
                      item.isDropdown && setOpenDropdown(item.id)
                    }
                    onMouseLeave={() => item.isDropdown && setOpenDropdown(null)}
                  >
                    {item.isDropdown ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={openDropdown === item.id}
                          aria-haspopup="true"
                          className={`relative h-full flex items-center gap-1 text-[13px] font-medium tracking-[0.03em] whitespace-nowrap transition-colors ${
                            active
                              ? isScrolled
                                ? "text-[#e61922]"
                                : "text-white"
                              : isScrolled
                              ? "text-gray-700 hover:text-gray-950"
                              : "text-gray-300 hover:text-white"
                          }`}
                          onClick={() => toggleDropdown(item.id)}
                        >
                          {item.name}
                          <ChevronDown
                            size={13}
                            className={`opacity-70 transition-transform duration-200 ${
                              openDropdown === item.id ? "rotate-180" : ""
                            }`}
                          />
                          {/* Bottom Hairline Indicator */}
                          <span
                            className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#ef1c24] transition-transform duration-300 origin-left ${
                              active
                                ? "scale-x-100"
                                : "scale-x-0 group-hover:scale-x-100"
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {/* Architectural Sharp-Edge Dropdown */}
                        <div
                          className={`absolute top-full left-0 w-56 transition-all duration-200 origin-top ${
                            openDropdown === item.id
                              ? "opacity-100 scale-y-100 pointer-events-auto"
                              : "opacity-0 scale-y-95 pointer-events-none"
                          }`}
                        >
                          <div
                            className={`py-2 border-x border-b shadow-2xl ${
                              isScrolled
                                ? "bg-white border-gray-200 text-gray-800"
                                : "bg-[#111114]/95 backdrop-blur-xl border-white/12 text-gray-200"
                            }`}
                          >
                            {item.dropdownItems.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                to={dropdownItem.path}
                                className={`block px-4 py-2.5 text-[13px] border-l-2 border-transparent transition-all ${
                                  isScrolled
                                    ? "hover:bg-gray-50 hover:text-[#e61922] hover:border-[#e61922]"
                                    : "hover:bg-white/[0.06] hover:text-white hover:border-[#ef1c24]"
                                }`}
                                onClick={() => setOpenDropdown(null)}
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className={`relative h-full flex items-center text-[13px] font-medium tracking-[0.03em] whitespace-nowrap transition-colors ${
                          active
                            ? isScrolled
                              ? "text-[#e61922]"
                              : "text-white"
                            : isScrolled
                            ? "text-gray-700 hover:text-gray-950"
                            : "text-gray-300 hover:text-white"
                        }`}
                      >
                        {item.name}
                        <span
                          className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#ef1c24] transition-transform duration-300 origin-left ${
                            active
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Right — Red Book Free Consulting CTA */}
          <button
            type="button"
            onClick={onOpenConsulting}
            className="hidden lg:inline-flex items-center gap-2 shrink-0 px-4 py-2.5 text-[13px] font-semibold tracking-wide bg-[#e61922] hover:bg-[#cc151d] text-white shadow-[0_8px_24px_-6px_rgba(230,25,34,0.65)] transition-all duration-200 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
          >
            <Calendar size={15} className="shrink-0" />
            <span>Book Free Consulting</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className={`lg:hidden p-2 transition-colors ${
              isScrolled
                ? "text-gray-900 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`border-t shadow-2xl overflow-y-auto max-h-[80vh] ${
            isScrolled
              ? "bg-white border-gray-200 text-gray-900"
              : "bg-[#0e0e11]/98 backdrop-blur-xl border-white/10 text-gray-100"
          }`}
        >
          <ul className="px-5 py-4 space-y-1">
            {navItems.map((item) => (
              <li key={item.name}>
                {item.isDropdown ? (
                  <div>
                    <button
                      type="button"
                      className={`flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium transition-colors border-b ${
                        isScrolled
                          ? "border-gray-100 text-gray-900"
                          : "border-white/5 text-white"
                      }`}
                      onClick={() => toggleDropdown(item.id)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          openDropdown === item.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`pl-4 space-y-1 overflow-hidden transition-all duration-200 ${
                        openDropdown === item.id ? "max-h-60 py-1.5" : "max-h-0"
                      }`}
                    >
                      {item.dropdownItems.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.path}
                          className={`block px-3 py-1.5 text-sm transition-colors ${
                            isScrolled
                              ? "text-gray-600 hover:text-[#e61922]"
                              : "text-gray-300 hover:text-white"
                          }`}
                          onClick={() => {
                            setOpenDropdown(null);
                            setIsMenuOpen(false);
                          }}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`block px-3 py-2.5 text-sm font-medium border-b transition-colors ${
                      isActive(item.path)
                        ? "text-[#ef1c24] border-[#ef1c24]/40"
                        : isScrolled
                        ? "text-gray-900 border-gray-100 hover:text-[#e61922]"
                        : "text-gray-100 border-white/5 hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="px-5 pb-5 pt-2">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenConsulting?.();
              }}
              className="flex items-center justify-center gap-2 w-full bg-[#e61922] hover:bg-[#cc151d] text-white py-3 text-sm font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <Calendar size={15} />
              <span>Book Free Consulting</span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#e61922] via-[#ef1c24] to-[#ff4d54] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
