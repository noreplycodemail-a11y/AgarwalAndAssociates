import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ChevronDown, Calendar, Menu, Home } from "lucide-react";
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
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      setIsScrolled(scrollTop > 40);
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
    { name: "Home", path: "/", isIcon: true },
    {
      name: "Studio",
      path: "/about",
      id: "about",
      isDropdown: true,
      dropdownItems: [
        { name: "About Agarwal & Associates", path: "/about" },
        { name: "Our Team", path: "/about/our-team" },
      ],
    },
    {
      name: "Portfolio",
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
      name: "Expertise",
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
    { name: "Visual Stories", path: "/gallery" },
    { name: "Client Voices", path: "/testimonials" },
    { name: "Journal", path: "/blog" },
    { name: "Let's Connect", path: "/contact" },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ease-out animate-[heroFadeUp_600ms_ease-out_forwards] ${
        isScrolled
          ? "top-0 mx-0 rounded-none bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm"
          : "top-5 lg:top-6 mx-3 sm:mx-5 xl:mx-[4%] rounded-full bg-white/10 backdrop-blur-md border border-[rgba(255,255,255,0.35)]"
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-5 lg:px-5 xl:px-7">
        <div className="flex items-center justify-between h-[64px] lg:h-[72px] gap-2 xl:gap-4 min-w-0">
          {/* Left: Agarwal & Associates Logo */}
          <Link
            aria-label="Agarwal & Associates Home"
            to="/"
            className="flex items-center shrink-0 group"
          >
            <img
              src={isScrolled ? logoDark : logoLight}
              alt="Agarwal & Associates Logo"
              className="h-8 lg:h-8 xl:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span
              className={`hidden xl:block mx-2.5 h-6 w-px transition-colors duration-300 ${
                isScrolled ? "bg-gray-300" : "bg-white/30"
              }`}
              aria-hidden="true"
            />
            <span
              className={`hidden xl:flex flex-col text-[10.5px] font-bold tracking-[0.14em] leading-[1.2] transition-colors duration-300 whitespace-nowrap ${
                isScrolled ? "text-[#171717]" : "text-white"
              }`}
            >
              <span>AGARWAL &amp;</span>
              <span className={isScrolled ? "text-gray-600" : "text-white/80"}>
                ASSOCIATES
              </span>
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center h-full min-w-0"
          >
            <ul className="flex items-center h-full gap-3 lg:gap-3.5 xl:gap-5 2xl:gap-7">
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
                          className={`relative py-2 flex items-center gap-1 text-[13px] xl:text-[14px] 2xl:text-[15px] tracking-[0.15px] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                            active
                              ? isScrolled
                                ? "font-semibold text-[#E51B23]"
                                : "font-semibold text-white"
                              : isScrolled
                              ? "font-medium text-[#171717] hover:text-[#E51B23]"
                              : "font-medium text-white/90 hover:text-white"
                          }`}
                          onClick={() => toggleDropdown(item.id)}
                        >
                          {item.name}
                          <ChevronDown
                            size={12}
                            className={`shrink-0 opacity-75 transition-transform duration-200 ${
                              openDropdown === item.id ? "rotate-180" : ""
                            }`}
                          />
                          <span
                            className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#E51B23] transition-transform duration-300 origin-left ${
                              active
                                ? "scale-x-100"
                                : "scale-x-0 group-hover:scale-x-100"
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {/* Dropdown Menu */}
                        <div
                          className={`absolute top-full left-0 pt-2 w-56 transition-all duration-200 origin-top ${
                            openDropdown === item.id
                              ? "opacity-100 scale-y-100 pointer-events-auto"
                              : "opacity-0 scale-y-95 pointer-events-none"
                          }`}
                        >
                          <div
                            className={`py-2 rounded-xl border shadow-lg ${
                              isScrolled
                                ? "bg-white border-gray-200 text-[#171717]"
                                : "bg-[#171717]/95 backdrop-blur-xl border-white/15 text-gray-200"
                            }`}
                          >
                            {item.dropdownItems.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                to={dropdownItem.path}
                                className={`block px-4 py-2.5 text-[13px] border-l-2 border-transparent transition-all ${
                                  isScrolled
                                    ? "hover:bg-gray-50 hover:text-[#E51B23] hover:border-[#E51B23]"
                                    : "hover:bg-white/[0.08] hover:text-white hover:border-[#E51B23]"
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
                        aria-label={item.isIcon ? "Home" : undefined}
                        className={`relative py-2 flex items-center text-[13px] xl:text-[14px] 2xl:text-[15px] tracking-[0.15px] whitespace-nowrap transition-colors duration-200 ${
                          active
                            ? isScrolled
                              ? "font-semibold text-[#E51B23]"
                              : "font-semibold text-white"
                            : isScrolled
                            ? "font-medium text-[#171717] hover:text-[#E51B23]"
                            : "font-medium text-white/90 hover:text-white"
                        }`}
                      >
                        {item.isIcon ? <Home size={16} aria-hidden="true" /> : item.name}
                        <span
                          className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#E51B23] transition-transform duration-300 origin-left ${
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

          {/* Right: Book Free Consulting CTA */}
          <button
            type="button"
            onClick={onOpenConsulting}
            className="hidden lg:inline-flex items-center gap-1.5 xl:gap-2 shrink-0 px-3.5 xl:px-4 2xl:px-5 py-2 xl:py-2.5 rounded-full text-[12px] xl:text-[13px] 2xl:text-[14px] font-semibold tracking-wide bg-[#E51B23] hover:bg-[#C81018] text-white transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <Calendar size={14} className="shrink-0" />
            <span>Let&apos;s Build Together</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
              isScrolled
                ? "text-[#171717] hover:bg-gray-100"
                : "text-white hover:bg-white/15"
            }`}
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`overflow-y-auto max-h-[75vh] ${
            isScrolled
              ? "bg-white border-t border-gray-200 text-[#171717]"
              : "mt-2 rounded-2xl bg-[#171717]/95 backdrop-blur-xl border border-white/15 text-gray-100"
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
                          ? "border-gray-100 text-[#171717]"
                          : "border-white/10 text-white"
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
                              ? "text-gray-600 hover:text-[#E51B23]"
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
                    aria-label={item.isIcon ? "Home" : undefined}
                    className={`block px-3 py-2.5 text-sm font-medium border-b transition-colors ${
                      isActive(item.path)
                        ? "text-[#E51B23] border-[#E51B23]/40"
                        : isScrolled
                        ? "text-[#171717] border-gray-100 hover:text-[#E51B23]"
                        : "text-gray-100 border-white/10 hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.isIcon ? <Home size={16} aria-hidden="true" /> : item.name}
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
              className="flex items-center justify-center gap-2 w-full rounded-full bg-[#E51B23] hover:bg-[#C81018] text-white py-3 text-sm font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <Calendar size={15} />
              <span>Let&apos;s Build Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#E51B23] via-[#C81018] to-[#E51B23] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
