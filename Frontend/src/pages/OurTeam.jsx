import React, { useEffect, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "../components/Breadcrumb";
import Reveal from "../components/Reveal";
import defaultImage from "../assets/about/default.webp";
import { fetchTeamData } from "../redux/dataSlice";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

function formatDisplayName(raw = "") {
  const cleaned = String(raw || "").trim();
  if (!cleaned) return "";
  // Normalize ALL-CAPS names (e.g. "RAJNISH AGARWAL") to clean Title Case
  if (cleaned === cleaned.toUpperCase()) {
    return cleaned
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return cleaned;
}

function getProfileSlug(member) {
  const name = String(member?.name || "").toLowerCase();
  if (name.includes("rajnish") && name.includes("agarwal")) {
    return "/about-ar-rajnish-agarwal";
  }
  if (name.includes("aekta") && name.includes("agarwal")) {
    return "/about-ar-aekta-agarwal";
  }
  return null;
}

export default function OurTeam() {
  const dispatch = useDispatch();
  const { teamData, status } = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchTeamData());
  }, [dispatch]);

  const team = useMemo(() => {
    const raw = Array.isArray(teamData)
      ? teamData
      : Array.isArray(teamData?.payload)
        ? teamData.payload
        : [];
    return [...raw].reverse();
  }, [teamData]);

  const isLoading = status === "loading" && team.length === 0;

  return (
    <div
      className="bg-[#F9F7F3] text-[#171717] min-h-screen"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Keep Dark Breadcrumb Banner so transparent white floating header stays sharp */}
      <Breadcrumb
        title="Our Team"
        items={[
          { name: "About", path: "/about" },
          { name: "Our Team", path: "/about/our-team" },
        ]}
      />

      <section
        id="our-team"
        className="relative py-16 md:py-20 lg:py-24 overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          {/* Editorial Index Bar */}
          <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3.5 mb-10 lg:mb-12">
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-8 h-[2px] bg-[#9E1C22]"
                aria-hidden="true"
              />
              <span className="text-[#82796E] text-xs font-medium tracking-[0.2em] uppercase">
                Studio People
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.16em] text-[#82796E]">
              {team.length > 0
                ? `${String(team.length).padStart(2, "0")} MEMBERS`
                : "LEADERSHIP & TEAM"}
            </span>
          </div>

          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 lg:mb-14">
            <Reveal variant="up" delay={40}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-[#171717] leading-[1.08]">
                Our Leadership{" "}
                <span
                  className="italic font-bold text-[#9E1C22]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Team.
                </span>
              </h2>
            </Reveal>

            <Reveal variant="up" delay={100}>
              <p className="text-sm sm:text-[15px] text-[#62605B] max-w-md leading-relaxed">
                Meet the architects, engineers, and designers bringing clarity,
                craft, and precision to every space we create.
              </p>
            </Reveal>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-[#E5E0D8]" />
                <div className="absolute inset-0 rounded-full border-2 border-[#9E1C22] border-t-transparent animate-spin" />
                <span className="text-[10px] font-bold tracking-wider text-[#171717]">
                  AA
                </span>
              </div>
              <p className="mt-4 text-sm text-[#62605B]">Loading team members...</p>
            </div>
          )}

          {/* Minimal Architectural Team Cards Grid */}
          {!isLoading && team.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-7">
              {team.map((member, index) => {
                const displayName = formatDisplayName(member.name);
                const profileLink = getProfileSlug(member);
                const cardInner = (
                  <div className="group relative h-full flex flex-col bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22]/45 p-2.5 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.16)] hover:shadow-[0_24px_48px_-22px_rgba(28,25,23,0.24)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    {/* Portrait Image Container */}
                    <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#EFECE6]">
                      <img
                        src={member.imageUrl || defaultImage}
                        alt={displayName}
                        loading={index < 4 ? "eager" : "lazy"}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = defaultImage;
                        }}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      />

                      {/* Soft architectural hover vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Corner Blueprint L-Ticks */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-white/80 group-hover:border-[#E51B23] transition-colors duration-300"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-[1.5px] border-r-[1.5px] border-white/70 group-hover:border-[#E51B23] transition-colors duration-300"
                      />

                      {/* Subtle Index Number Badge */}
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-sm text-[10px] font-mono tracking-wider text-white/95">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Profile Pill on Hover (when profile page exists) */}
                      {profileLink && (
                        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-[#171717] hover:bg-[#9E1C22] hover:text-white text-[11px] font-semibold tracking-[0.1em] uppercase shadow-md transition-colors">
                            <span>View Profile</span>
                            <ArrowUpRight size={13} />
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Clean Minimal Caption Area */}
                    <div className="pt-4 pb-2.5 px-2.5 text-center flex flex-col flex-grow justify-between">
                      <div>
                        <h3 className="text-[17px] font-bold text-[#171717] group-hover:text-[#9E1C22] leading-snug tracking-[-0.01em] transition-colors duration-300">
                          {displayName}
                        </h3>
                        {member.department && (
                          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E1C22] mt-1.5">
                            {member.department}
                          </p>
                        )}
                      </div>

                      {/* Signature Short Crimson Accent Bar */}
                      <span
                        aria-hidden="true"
                        className="mx-auto mt-3.5 block w-8 h-[2px] rounded-full bg-[#D8D3C9] group-hover:w-14 group-hover:bg-[#9E1C22] transition-all duration-300"
                      />
                    </div>
                  </div>
                );

                return (
                  <Reveal
                    key={member._id || `${member.name}-${index}`}
                    variant="up"
                    delay={Math.min((index % 4) * 70, 210)}
                    duration={650}
                    className="h-full"
                  >
                    {profileLink ? (
                      <Link to={profileLink} className="block h-full">
                        {cardInner}
                      </Link>
                    ) : (
                      cardInner
                    )}
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* Empty Fallback */}
          {!isLoading && team.length === 0 && (
            <div className="bg-white rounded-2xl border border-[#E5E0D8] py-16 px-6 text-center">
              <p className="text-base font-semibold text-[#171717]">
                Team profiles are currently updating.
              </p>
              <p className="text-sm text-[#78716C] mt-1">
                Please check back shortly or contact our studio directly.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
