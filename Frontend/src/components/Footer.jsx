import React, { useEffect } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogData } from "../redux/dataSlice";
import BlogData from "../Data/BlogData";
import cclogo from "../assets/ccogo-suhel.webp";
import logoDark from "../assets/logo-removebg.png";
import Reveal from "./Reveal";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "Studio", to: "/about" },
  { label: "Portfolio", to: "/projects" },
  { label: "Expertise", to: "/services" },
  { label: "Visual Stories", to: "/gallery" },
  { label: "Client Voices", to: "/testimonials" },
  { label: "Journal", to: "/blog" },
  { label: "Let's Connect", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy" },
];

const SERVICE_LINKS = [
  { label: "Architectural Consultant", to: "/services/architectural-consultant" },
  { label: "Interior Design", to: "/services/interior-design" },
  { label: "Engineering Services", to: "/services/engineering-services" },
  { label: "Project Management", to: "/services/project-management" },
  { label: "Urban Planning", to: "/services/urban-planning" },
  {
    label: "Admin Login",
    href: "https://architectrajnish.in/admin",
    external: true,
  },
];

export default function Footer() {
  const dispatch = useDispatch();
  const { blogData } = useSelector((state) => state.data);

  useEffect(() => {
    if (!Array.isArray(blogData) || blogData.length === 0) {
      dispatch(fetchBlogData());
    }
  }, [dispatch, blogData]);

  const latestBlogs = (
    Array.isArray(blogData) && blogData.length > 0 ? blogData : BlogData
  ).slice(0, 3);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative bg-[#F8F7F4] text-[#44403C] border-t border-[#D8D4CD] overflow-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Subtle Light Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={GRID_STYLE}
      />

      <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12 pt-12 lg:pt-14">
        {/* Top Band: Brand Identity + Pre-Footer CTA */}
        <Reveal variant="up" duration={700}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#D8D4CD] items-center">
            {/* Left: Brand */}
            <div className="lg:col-span-5">
              <Link
                to="/"
                aria-label="Agarwal & Associates Home"
                className="inline-flex items-center group mb-5"
              >
                <img
                  src={logoDark}
                  alt="Agarwal & Associates Logo"
                  className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  className="mx-3.5 h-8 w-px bg-[#D8D4CD]"
                  aria-hidden="true"
                />
                <span className="flex flex-col text-xs sm:text-[13px] font-bold tracking-[0.14em] leading-[1.2] text-[#171717]">
                  <span>AGARWAL &amp;</span>
                  <span className="text-[#62605B]">ASSOCIATES</span>
                </span>
              </Link>

              <p className="text-sm sm:text-[15px] text-[#62605B] leading-relaxed max-w-md mb-6">
                Crafting iconic residential, commercial, and institutional
                landmarks across India since{" "}
                <span className="text-[#171717] font-semibold">1993</span> —
                blending timeless architecture with human-centered engineering.
              </p>

              {/* Refined Social Buttons */}
              <div className="flex items-center gap-3">
                <a
                  aria-label="Facebook"
                  href="https://www.facebook.com/profile.php?id=100081272239706"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-[#D8D4CD] bg-white hover:bg-[#B6242B] hover:border-[#B6242B] text-[#171717] hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                >
                  <FaFacebookF size={14} />
                </a>
                <a
                  aria-label="LinkedIn"
                  href="https://www.linkedin.com/in/architectrajnishagarwal/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-[#D8D4CD] bg-white hover:bg-[#B6242B] hover:border-[#B6242B] text-[#171717] hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                >
                  <FaLinkedinIn size={15} />
                </a>
                <a
                  aria-label="Call Us"
                  href="tel:0522-4062110"
                  className="w-10 h-10 rounded-full border border-[#D8D4CD] bg-white hover:bg-[#B6242B] hover:border-[#B6242B] text-[#171717] hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                >
                  <Phone size={15} />
                </a>
              </div>
            </div>

            {/* Right: Light Sculpted CTA Card */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl p-7 sm:p-8 xl:p-9 border border-[#D8D4CD] bg-white shadow-[0_12px_34px_rgba(28,25,23,0.06)] overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 rounded-tl-md border-t-[1.5px] border-l-[1.5px] border-[#B6242B]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 right-3.5 w-4 h-4 rounded-br-md border-b-[1.5px] border-r-[1.5px] border-[#B6242B]/50"
                />

                <div className="relative z-10">
                  <p className="text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-[#B6242B] mb-2">
                    Start A Conversation
                  </p>
                  <h3 className="text-2xl sm:text-[1.75rem] font-semibold text-[#171717] tracking-tight leading-snug">
                    Let&apos;s design something{" "}
                    <span
                      className="italic text-[#B6242B]"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      iconic
                    </span>{" "}
                    together.
                  </h3>
                </div>

                <Link
                  to="/contact"
                  className="relative z-10 inline-flex items-center gap-2 shrink-0 bg-[#B6242B] hover:bg-[#9E2A2B] text-white text-xs font-semibold tracking-[0.12em] uppercase px-6 py-3.5 rounded-md shadow-sm transition-all duration-200 group"
                >
                  <span>Get In Touch</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Middle Band: 4 Balanced Architectural Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-10">
          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.18em] uppercase text-[#171717] mb-5">
              <span className="w-4 h-[2px] bg-[#B6242B]" aria-hidden="true" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm text-[#62605B] hover:text-[#B6242B] transition-all duration-200"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#C5C0B8] group-hover:bg-[#B6242B] transition-colors" />
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h4 className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.18em] uppercase text-[#171717] mb-5">
              <span className="w-4 h-[2px] bg-[#B6242B]" aria-hidden="true" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-[#62605B] hover:text-[#B6242B] transition-all duration-200"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#C5C0B8] group-hover:bg-[#B6242B] transition-colors" />
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {item.label}
                      </span>
                      <ArrowUpRight
                        size={13}
                        className="opacity-60 group-hover:text-[#B6242B] group-hover:opacity-100 transition-all"
                      />
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-2 text-sm text-[#62605B] hover:text-[#B6242B] transition-all duration-200"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#C5C0B8] group-hover:bg-[#B6242B] transition-colors" />
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {item.label}
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Latest Blogs */}
          <div className="lg:col-span-3">
            <h4 className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.18em] uppercase text-[#171717] mb-5">
              <span className="w-4 h-[2px] bg-[#B6242B]" aria-hidden="true" />
              Latest Blogs
            </h4>
            <div className="space-y-4">
              {latestBlogs.map((blog, i) => (
                <Link
                  key={blog._id || blog.id || i}
                  to={`/blog-detail/${blog.slug}`}
                  className="group flex items-center gap-3.5 p-2 -mx-2 rounded-lg hover:bg-white transition-colors duration-200"
                >
                  <div className="w-14 h-12 shrink-0 rounded-md overflow-hidden border border-[#D8D4CD] bg-[#EFECE6]">
                    <img
                      src={blog.imageUrl || blog.image}
                      alt={blog.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono font-semibold tracking-[0.12em] uppercase text-[#B6242B] mb-0.5">
                      {blog.category || "Article"}
                    </p>
                    <p className="text-sm font-medium text-[#171717] group-hover:text-[#B6242B] line-clamp-2 leading-snug transition-colors">
                      {blog.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-4 min-w-0">
            <h4 className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.18em] uppercase text-[#171717] mb-5">
              <span className="w-4 h-[2px] bg-[#B6242B]" aria-hidden="true" />
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:05224062110"
                  className="group flex items-start gap-3 text-sm text-[#44403C] hover:text-[#B6242B] transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg border border-[#D8D4CD] bg-white group-hover:border-[#B6242B] group-hover:bg-[#B6242B] text-[#B6242B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Phone size={15} />
                  </span>
                  <div className="pt-0.5">
                    <p className="text-[10px] font-mono tracking-[0.14em] uppercase text-[#82796E]">
                      Phone
                    </p>
                    <p className="font-semibold text-[#171717] group-hover:text-[#B6242B] mt-0.5 transition-colors">
                      0522-4062110
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="mailto:associatesagarwallko@gmail.com"
                  className="group flex items-start gap-3 text-sm text-[#44403C] hover:text-[#B6242B] transition-colors min-w-0"
                >
                  <span className="w-9 h-9 rounded-lg border border-[#D8D4CD] bg-white group-hover:border-[#B6242B] group-hover:bg-[#B6242B] text-[#B6242B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Mail size={15} />
                  </span>
                  <div className="pt-0.5 min-w-0">
                    <p className="text-[10px] font-mono tracking-[0.14em] uppercase text-[#82796E]">
                      Email
                    </p>
                    <p className="font-semibold text-[#171717] group-hover:text-[#B6242B] mt-0.5 text-[13px] xl:text-sm sm:whitespace-nowrap transition-colors">
                      associatesagarwallko@gmail.com
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="https://maps.app.goo.gl/o5pdPpz7rtbvcN1N8"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-3 text-sm text-[#44403C] hover:text-[#B6242B] transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg border border-[#D8D4CD] bg-white group-hover:border-[#B6242B] group-hover:bg-[#B6242B] text-[#B6242B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <MapPin size={15} />
                  </span>
                  <div className="pt-0.5">
                    <p className="text-[10px] font-mono tracking-[0.14em] uppercase text-[#82796E]">
                      Studio
                    </p>
                    <p className="mt-0.5 leading-snug text-[#44403C]">
                      HIG-42 Sector-E, Aliganj, Lucknow
                    </p>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Credit Bar */}
        <div className="border-t border-[#D8D4CD] py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#62605B] text-center md:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-[#171717] font-semibold">
              Agarwal &amp; Associates
            </span>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-[#62605B]">
            <span>Designed by</span>
            <a
              aria-label="Code Crafter"
              href="https://www.codecrafter.co.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center opacity-80 hover:opacity-100 transition-opacity"
            >
              <img
                src={cclogo}
                alt="CodeCrafter Logo"
                className="w-24 sm:w-28 h-auto object-contain brightness-0"
              />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.14em] uppercase text-[#62605B] hover:text-[#B6242B] transition-colors group cursor-pointer"
          >
            <span>Back to top</span>
            <span className="w-8 h-8 rounded-full border border-[#D8D4CD] bg-white group-hover:border-[#B6242B] group-hover:bg-[#B6242B] text-[#171717] group-hover:text-white flex items-center justify-center transition-all duration-200">
              <ArrowUp size={13} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
