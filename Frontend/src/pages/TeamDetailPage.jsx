import React, { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  User,
  Briefcase,
  GraduationCap,
  Clock,
  Award,
  Building2,
  Layers,
  Layout,
  ChevronLeft,
  ArrowUpRight,
} from "lucide-react";
import teamStaticData from "../Data/TeamData";
import defaultImage from "../assets/about/default.webp";
import rajneeshImg from "../assets/about/rajneesh.jpg";
import { fetchTeamData } from "../redux/dataSlice";
import Breadcrumb from "../components/Breadcrumb";
import Reveal from "../components/Reveal";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

const SECTION_ICONS = [Award, Briefcase, Building2, Layers, Layout, User];

function normalizeName(raw = "") {
  return String(raw || "")
    .toLowerCase()
    .replace(/\b(ar|er|mr|mrs|ms|dr)\.?\s*/g, "")
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export default function TeamDetailPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { teamData } = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchTeamData());
  }, [dispatch]);

  const member = useMemo(
    () => teamStaticData.find((item) => item.slug === slug) || null,
    [slug]
  );

  // Pull real uploaded photo from API teamData by matching normalized name
  const profileImage = useMemo(() => {
    if (!member) return defaultImage;
    const apiList = Array.isArray(teamData)
      ? teamData
      : Array.isArray(teamData?.payload)
        ? teamData.payload
        : [];
    const targetName = normalizeName(member.name);
    const apiMatch = apiList.find(
      (item) => normalizeName(item?.name) === targetName
    );
    if (apiMatch?.imageUrl) return apiMatch.imageUrl;
    if (targetName.includes("rajnish") && targetName.includes("agarwal")) {
      return rajneeshImg;
    }
    return member.image || defaultImage;
  }, [member, teamData]);

  if (!member) {
    return (
      <div
        className="min-h-screen bg-[#F9F7F3] flex flex-col"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        <div className="h-28 bg-[#121110]" />
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#9E1C22] mb-3">
            404 / Not Found
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold text-[#171717] mb-3"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Member Not Found.
          </h1>
          <p className="text-sm text-[#62605B] max-w-md mb-8">
            The team member profile you&apos;re looking for doesn&apos;t exist
            or has been updated.
          </p>
          <Link
            to="/about/our-team"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9E1C22] hover:bg-[#82151A] text-white text-sm font-semibold transition-colors"
          >
            <ChevronLeft size={16} />
            <span>Back to Our Team</span>
          </Link>
        </div>
      </div>
    );
  }

  const sections = Array.isArray(member.detail) ? member.detail : [];

  return (
    <div
      className="bg-[#F9F7F3] text-[#171717] min-h-screen overflow-x-clip"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Keep Dark Breadcrumb Banner so transparent white floating header stays sharp */}
      <Breadcrumb
        title={member.name}
        items={[
          { name: "Studio", path: "/about" },
          { name: "Our Team", path: "/about/our-team" },
        ]}
      />

      <section className="relative py-10 md:py-14 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10">
            {/* LEFT: Sticky Portrait Profile Card (Real API Image) */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal variant="up" delay={40}>
                  <div className="relative bg-white rounded-2xl border border-[#E5E0D8] p-3.5 shadow-[0_22px_50px_-28px_rgba(28,25,23,0.16)]">
                    {/* Architectural Crimson L-Bracket */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 w-9 h-9 border-t-[3px] border-l-[3px] border-[#9E1C22] rounded-tl-2xl z-10"
                    />

                    {/* Tall Clean Portrait Image */}
                    <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#EFECE6]">
                      <img
                        src={profileImage}
                        alt={member.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = defaultImage;
                        }}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                      {member.experience && (
                        <span className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold tracking-[0.1em] uppercase text-[#171717] shadow-sm">
                          {member.experience} Exp.
                        </span>
                      )}
                    </div>

                    {/* Profile Info */}
                    <div className="px-2 pt-5 pb-2">
                      <h2
                        className="text-2xl sm:text-[1.75rem] font-bold text-[#171717] leading-tight"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        {member.name}
                      </h2>
                      <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#9E1C22] mt-1">
                        {member.position}
                      </p>

                      {/* Divider + Quick Facts */}
                      <div className="mt-5 pt-4 border-t border-[#ECE7DF] space-y-4">
                        <div className="flex items-start gap-3">
                          <span className="w-9 h-9 rounded-lg bg-[#F4EBEB] text-[#9E1C22] flex items-center justify-center shrink-0">
                            <GraduationCap size={17} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#82796E]">
                              Education
                            </p>
                            <p className="text-xs sm:text-[13px] text-[#44403C] leading-relaxed mt-0.5">
                              {member.education || "Not Available"}
                            </p>
                          </div>
                        </div>

                        {member.experience && (
                          <div className="flex items-start gap-3">
                            <span className="w-9 h-9 rounded-lg bg-[#F4EBEB] text-[#9E1C22] flex items-center justify-center shrink-0">
                              <Clock size={16} />
                            </span>
                            <div className="min-w-0">
                              <p className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#82796E]">
                                Experience
                              </p>
                              <p className="text-sm font-semibold text-[#171717] mt-0.5">
                                {member.experience}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Clean Action Links */}
                      <div className="mt-6 pt-4 border-t border-[#ECE7DF] flex flex-col gap-2.5">
                        <Link
                          to="/contact"
                          className="w-full py-3 px-4 rounded-xl bg-[#9E1C22] hover:bg-[#82151A] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_10px_22px_-8px_rgba(158,28,34,0.42)] transition-colors group"
                        >
                          <span>Book Consultation</span>
                          <ArrowUpRight
                            size={15}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                        <Link
                          to="/about/our-team"
                          className="w-full py-2.5 px-4 rounded-xl border border-[#D8D3C9] hover:border-[#171717] text-[#171717] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <ChevronLeft size={14} />
                          <span>Back to Team</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* RIGHT: All Background Sections Open & Clearly Readable (No Accordion Click Needed) */}
            <div className="lg:col-span-8 space-y-5">
              {sections.length > 0 ? (
                sections.map((section, index) => {
                  const Icon = SECTION_ICONS[index % SECTION_ICONS.length];
                  return (
                    <Reveal
                      key={section.title || index}
                      variant="up"
                      delay={Math.min(index * 70, 210)}
                      duration={650}
                    >
                      <div className="relative bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 shadow-[0_16px_40px_-28px_rgba(28,25,23,0.14)] overflow-hidden">
                        {/* Subtle top-right architectural L-tick */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t-[1.5px] border-r-[1.5px] border-[#D8D3C9]"
                        />

                        {/* Section Header */}
                        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#ECE7DF]">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span className="w-11 h-11 rounded-xl bg-[#F4EBEB] text-[#9E1C22] flex items-center justify-center shrink-0">
                              <Icon size={20} strokeWidth={1.7} />
                            </span>
                            <h3
                              className="text-xl sm:text-2xl font-bold text-[#171717] leading-snug"
                              style={{
                                fontFamily:
                                  "'Cormorant Garamond', Georgia, serif",
                              }}
                            >
                              {section.title}
                            </h3>
                          </div>

                          <span className="text-xs font-mono tracking-[0.16em] text-[#A8A29E] shrink-0">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {/* Open Bullet List */}
                        {Array.isArray(section.points) &&
                          section.points.length > 0 && (
                            <ul className="space-y-3">
                              {section.points.map((point, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-3.5 text-[14.5px] sm:text-[15px] text-[#44403C] leading-[1.72]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[#9E1C22] mt-[10px] shrink-0"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                      </div>
                    </Reveal>
                  );
                })
              ) : (
                <div className="bg-white rounded-2xl border border-[#E5E0D8] p-10 text-center">
                  <p className="text-sm text-[#62605B]">
                    Additional profile details will be updated soon.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
