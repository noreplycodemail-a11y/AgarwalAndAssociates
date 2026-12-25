import React, { useMemo, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Copy,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";
import axios from "axios";
import Breadcrumb from "../components/Breadcrumb";
import Reveal from "../components/Reveal";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

const CONTACT_METHODS = [
  {
    index: "01",
    icon: Phone,
    title: "Call Us",
    content: "0522-4062110",
    copyValue: "0522-4062110",
    details: "Mon – Fri, 9:00 AM to 6:00 PM",
    link: "tel:05224062110",
    external: false,
  },
  {
    index: "02",
    icon: Mail,
    title: "Email Us",
    content: "associatesagarwallko@gmail.com",
    copyValue: "associatesagarwallko@gmail.com",
    details: "We respond within 24 hours",
    link: "mailto:associatesagarwallko@gmail.com",
    external: false,
  },
  {
    index: "03",
    icon: MapPin,
    title: "Visit Studio",
    content: "HIG-42 Sector-E, Aliganj, Lucknow",
    copyValue: null,
    details: "Find us on Google Maps",
    link: "https://maps.app.goo.gl/o5pdPpz7rtbvcN1N8",
    external: true,
  },
];

const SERVICE_OPTIONS = [
  { value: "architectural-consultant", label: "Architectural Consultant" },
  { value: "interior-design", label: "Interior Design" },
  { value: "engineering-services", label: "Engineering Services" },
  { value: "project-management", label: "Project Management" },
  { value: "urban-planning", label: "Urban Planning" },
];

const FAQS = [
  {
    q: "How quickly will I get a response?",
    a: "We typically respond to all project inquiries within 24 hours during business days.",
  },
  {
    q: "Do you offer support on weekends?",
    a: "Limited consultations are available on Saturdays between 10:00 AM and 4:00 PM. For urgent matters, please email us directly.",
  },
  {
    q: "Can I schedule a studio visit or call?",
    a: "Yes — submit the inquiry form with your preferred service and our team will arrange a call or studio visit at a convenient time.",
  },
];

function getStudioOpenStatus() {
  try {
    const nowIst = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
    );
    const day = nowIst.getDay(); // 0 = Sun, 6 = Sat
    const minutes = nowIst.getHours() * 60 + nowIst.getMinutes();

    if (day >= 1 && day <= 5) {
      return minutes >= 9 * 60 && minutes < 18 * 60;
    }
    if (day === 6) {
      return minutes >= 10 * 60 && minutes < 16 * 60;
    }
    return false;
  } catch {
    return false;
  }
}

const INPUT_CLASS =
  "w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E2DDD4] text-sm text-[#171717] placeholder:text-[#A8A29E] focus:outline-none focus:bg-white focus:border-[#9E1C22] focus:ring-2 focus:ring-[#9E1C22]/15 transition-all duration-200";

export default function ContactUsPage() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
  });
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const isStudioOpen = useMemo(() => getStudioOpenStatus(), []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleCopy = async (e, value, key) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard failure silently
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setFormStatus({ submitted: false, loading: true });

    try {
      await axios.post(`${backendUrl}/inquiry/save`, formState);
      setFormStatus({ submitted: true, loading: false });
      setFormState({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch {
      setError("Something went wrong while sending your message. Please try again.");
      setFormStatus({ submitted: false, loading: false });
    }
  };

  return (
    <div
      className="bg-[#F9F7F3] text-[#171717] min-h-screen overflow-x-clip"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Keep Dark Breadcrumb Banner so transparent white floating header stays sharp */}
      <Breadcrumb
        title="Contact Us"
        items={[{ name: "Contact Us", path: "/contact" }]}
      />

      <section className="relative py-10 md:py-12 lg:py-14">
        {/* Subtle Architectural CAD Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12 space-y-8 lg:space-y-10">
          {/* 01–03 / Sleek Architectural Contact Cards (Radial Color Overlay from Icon Center) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {CONTACT_METHODS.map((method, idx) => {
              const Icon = method.icon;
              const isCopied = copiedKey === method.index;
              return (
                <Reveal key={method.index} variant="up" delay={idx * 70} duration={620}>
                  <a
                    href={method.link}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    className="group relative h-full flex flex-col justify-between items-center text-center bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22] p-6 sm:p-7 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.14)] hover:shadow-[0_24px_48px_-18px_rgba(158,28,34,0.38)] hover:-translate-y-1 transition-all duration-400 overflow-hidden"
                  >
                    {/* Smooth Slow Crimson Color Overlay Blooming from Icon Center */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[58px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-[#B6242B] via-[#9E1C22] to-[#7A1318] scale-0 opacity-0 group-hover:scale-[14] group-hover:opacity-100 transition-all duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />

                    {/* Subtle Top-Left Index & Top-Right Copy */}
                    <div className="relative z-10 w-full flex items-center justify-between mb-1">
                      <span className="text-[11px] font-mono tracking-[0.16em] text-[#A8A29E] group-hover:text-white/75 transition-colors duration-700">
                        {method.index}
                      </span>

                      {method.copyValue ? (
                        <button
                          type="button"
                          onClick={(e) =>
                            handleCopy(e, method.copyValue, method.index)
                          }
                          aria-label={`Copy ${method.title}`}
                          title={`Copy ${method.content}`}
                          className="w-8 h-8 rounded-lg border border-[#E5E0D8] bg-[#FAF8F5] group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white hover:!bg-white hover:!text-[#9E1C22] text-[#78716C] flex items-center justify-center transition-all duration-300 cursor-pointer"
                        >
                          {isCopied ? (
                            <Check size={14} className="text-emerald-600 group-hover:text-white" />
                          ) : (
                            <Copy size={13} />
                          )}
                        </button>
                      ) : (
                        <span className="w-8 h-8" aria-hidden="true" />
                      )}
                    </div>

                    {/* Centered Icon + Details */}
                    <div className="relative z-10 flex flex-col items-center flex-1 justify-center my-2">
                      <span className="w-14 h-14 rounded-2xl bg-[#F4EBEB] text-[#9E1C22] group-hover:bg-white group-hover:text-[#9E1C22] group-hover:scale-105 group-hover:shadow-lg flex items-center justify-center mb-4 transition-all duration-700">
                        <Icon size={23} strokeWidth={1.75} />
                      </span>

                      <h3 className="text-base sm:text-[17px] font-bold text-[#171717] group-hover:text-white mb-1 transition-colors duration-700">
                        {method.title}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15px] font-semibold text-[#9E1C22] group-hover:text-white/95 break-words transition-colors duration-700">
                        {method.content}
                      </p>
                    </div>

                    {/* Bottom Subtle Meta */}
                    <div className="relative z-10 w-full mt-4 pt-3.5 border-t border-[#F0ECE4] group-hover:border-white/20 flex items-center justify-between text-xs text-[#78716C] group-hover:text-white/85 transition-colors duration-700">
                      <span>{isCopied ? "Copied to clipboard!" : method.details}</span>
                      <ArrowUpRight
                        size={14}
                        className="text-[#A8A29E] group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      />
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Main 12-Col Split: Form Card + Hours & FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT: Architectural Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal variant="up" delay={80}>
                <div className="relative bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 xl:p-10 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.14)] overflow-hidden">
                  {/* Top-Left Crimson Corner L-Tick */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-[2px] border-l-[2px] border-[#9E1C22]"
                  />

                  <div className="mb-7 pl-2">
                    <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1.5">
                      Project Inquiry
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#171717]">
                      Send Us a{" "}
                      <span
                        className="italic font-bold text-[#9E1C22]"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        Message.
                      </span>
                    </h2>
                  </div>

                  {formStatus.submitted ? (
                    <div className="flex flex-col items-center justify-center py-14 px-4 text-center">
                      <span className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-5">
                        <CheckCircle2 size={30} />
                      </span>
                      <h3
                        className="text-2xl sm:text-3xl font-bold text-[#171717] mb-2"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        Thank You for Reaching Out!
                      </h3>
                      <p className="text-sm text-[#62605B] max-w-md mb-7 leading-relaxed">
                        Your inquiry has been received by Agarwal &amp;
                        Associates. Our team will connect with you within 24
                        hours.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setFormStatus({ submitted: false, loading: false })
                        }
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>Send Another Message</span>
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {error && (
                        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700">
                          <AlertCircle size={16} className="shrink-0 mt-0.5" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-xs font-semibold tracking-wider uppercase text-[#57534E] mb-2"
                          >
                            Full Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                            placeholder="Enter your full name"
                            required
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold tracking-wider uppercase text-[#57534E] mb-2"
                          >
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formState.email}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                            placeholder="email@example.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-xs font-semibold tracking-wider uppercase text-[#57534E] mb-2"
                          >
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            pattern="^[6-9]\d{9}$"
                            title="Phone Number should be 10 digits and start with 6 to 9"
                            inputMode="numeric"
                            maxLength="10"
                            value={formState.phone}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                            placeholder="10-digit mobile number"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="service"
                            className="block text-xs font-semibold tracking-wider uppercase text-[#57534E] mb-2"
                          >
                            Interested In
                          </label>
                          <select
                            id="service"
                            name="service"
                            value={formState.service}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                            required
                          >
                            <option value="">Select a Service</option>
                            {SERVICE_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold tracking-wider uppercase text-[#57534E] mb-2"
                        >
                          Project Details
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          rows="5"
                          className={`${INPUT_CLASS} resize-y`}
                          placeholder="Tell us about your plot, vision, location, or timeline..."
                          required
                        />
                      </div>

                      <button
                        disabled={formStatus.loading}
                        type="submit"
                        className="w-full py-3.5 px-6 rounded-xl bg-[#9E1C22] hover:bg-[#82151A] disabled:opacity-65 disabled:cursor-not-allowed text-white text-sm font-semibold tracking-wide flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(158,28,34,0.45)] transition-all duration-200 cursor-pointer group"
                      >
                        {formStatus.loading ? (
                          <>
                            <Loader2 size={17} className="animate-spin" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send
                              size={16}
                              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            {/* RIGHT: Studio Hours (with Live IST Status) + Collapsible Hairline FAQ */}
            <div className="lg:col-span-5 space-y-6">
              {/* Business Hours Card */}
              <Reveal variant="up" delay={120}>
                <div className="relative bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-7 shadow-[0_18px_46px_-28px_rgba(28,25,23,0.14)] overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-[#9E1C22]"
                  />

                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3.5">
                      <span className="w-11 h-11 rounded-xl bg-[#F4EBEB] text-[#9E1C22] flex items-center justify-center shrink-0">
                        <Clock size={20} strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#171717]">
                          Business Hours
                        </h3>
                        <p className="text-xs text-[#78716C]">
                          IST · Lucknow Studio
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-[0.1em] uppercase border ${
                        isStudioOpen
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-stone-100 text-stone-600 border-stone-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isStudioOpen
                            ? "bg-emerald-500 animate-pulse"
                            : "bg-stone-400"
                        }`}
                      />
                      {isStudioOpen ? "Open Now" : "Closed"}
                    </span>
                  </div>

                  <div className="divide-y divide-[#ECE7DF] text-sm">
                    <div className="py-3 flex justify-between items-center">
                      <span className="text-[#62605B]">Monday – Friday</span>
                      <span className="font-semibold text-[#171717]">
                        9:00 AM – 6:00 PM
                      </span>
                    </div>
                    <div className="py-3 flex justify-between items-center">
                      <span className="text-[#62605B]">Saturday</span>
                      <span className="font-semibold text-[#171717]">
                        10:00 AM – 4:00 PM
                      </span>
                    </div>
                    <div className="pt-3 flex justify-between items-center">
                      <span className="text-[#62605B]">Sunday</span>
                      <span className="font-semibold text-[#9E1C22]">
                        Closed
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Collapsible FAQ Card */}
              <Reveal variant="up" delay={170}>
                <div className="bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-7 shadow-[0_18px_46px_-28px_rgba(28,25,23,0.14)]">
                  <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1">
                    Quick Answers
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-[#171717] mb-4">
                    Frequently Asked Questions
                  </h3>

                  <div className="divide-y divide-[#ECE7DF]">
                    {FAQS.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.q} className="py-3.5 first:pt-2 last:pb-1">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-3 text-left cursor-pointer group"
                          >
                            <span
                              className={`text-sm font-semibold transition-colors ${
                                isOpen
                                  ? "text-[#9E1C22]"
                                  : "text-[#171717] group-hover:text-[#9E1C22]"
                              }`}
                            >
                              {faq.q}
                            </span>
                            <ChevronDown
                              size={16}
                              className={`shrink-0 text-[#82796E] transition-transform duration-300 ${
                                isOpen ? "rotate-180 text-[#9E1C22]" : ""
                              }`}
                            />
                          </button>

                          {isOpen && (
                            <p className="text-xs sm:text-[13.5px] text-[#62605B] leading-relaxed mt-2.5 pr-4">
                              {faq.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Framed Full-Width Studio Location Map */}
          <Reveal variant="up" delay={100}>
            <div className="relative bg-white rounded-2xl border border-[#E5E0D8] p-4 sm:p-6 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.14)] overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-[2.5px] border-l-[2.5px] border-[#9E1C22] rounded-tl-2xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 border-b-[2px] border-r-[2px] border-[#171717]/20 rounded-br-2xl"
              />

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 px-1">
                <div>
                  <p className="text-[10.5px] font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-1">
                    Studio Location
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#171717]">
                    Visit Us in{" "}
                    <span
                      className="italic font-bold text-[#9E1C22]"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      Lucknow.
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#62605B] mt-1">
                    HIG-42, Sector-E, Aliganj, Lucknow, Uttar Pradesh
                  </p>
                </div>

                <a
                  href="https://maps.app.goo.gl/o5pdPpz7rtbvcN1N8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D8D3C9] hover:border-[#9E1C22] hover:bg-[#9E1C22] hover:text-white text-xs font-semibold tracking-wider uppercase text-[#171717] transition-all duration-200 w-fit shrink-0"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="w-full h-72 sm:h-80 lg:h-[400px] rounded-xl overflow-hidden border border-[#ECE7DF]">
                <iframe
                  title="Agarwal & Associates Studio Location Map"
                  className="w-full h-full"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.5013528711643!2d80.93925357468287!3d26.88757947666216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3999562b42ee1ea1%3A0xc9ab179186eddb10!2sAgarwal%20and%20associates!5e0!3m2!1sen!2sin!4v1746380775936!5m2!1sen!2sin"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
