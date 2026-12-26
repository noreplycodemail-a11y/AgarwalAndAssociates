import React, { useEffect, useMemo, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "../components/Breadcrumb";
import Reveal from "../components/Reveal";
import { fetchGalleryData } from "../redux/dataSlice";

import b1 from "../assets/project/b1.jpg";
import b2 from "../assets/project/b2.jpg";
import b3 from "../assets/project/b3.jpg";
import b4 from "../assets/project/b4.jpg";
import p1 from "../assets/project/mandi-gate.png";
import p2 from "../assets/project/shoping-arcade.png";
import p3 from "../assets/project/residence-lakhimpur.png";
import p4 from "../assets/project/rohit-tower.png";
import p5 from "../assets/project/rcf-lalganj.png";
import p6 from "../assets/project/residenceatgomatinagar.png";
import p7 from "../assets/project/shoping-complex.png";
import p8 from "../assets/project/tample-gosaiganj.png";
import p9 from "../assets/project/vishwnath-academy.png";
import p10 from "../assets/project/asharam.png";
import p11 from "../assets/project/bank-madurai.png";
import p12 from "../assets/project/form-house.png";
import p13 from "../assets/project/residence-gomati.png";
import p14 from "../assets/project/five-star.png";
import p15 from "../assets/project/mrrashtogi.png";
import p16 from "../assets/project/resort.png";
import p17 from "../assets/project/ice-factory.png";
import p18 from "../assets/project/iti-college.png";

const GRID_STYLE = {
  backgroundImage: `
    linear-gradient(to right, #D8D4CD35 1px, transparent 1px),
    linear-gradient(to bottom, #D8D4CD35 1px, transparent 1px)
  `,
  backgroundSize: "30px 30px",
};

const LOCAL_PROJECT_PHOTOS = [
  { id: "proj-b4", imageUrl: b4, alt: "Heritage Civic Architecture Complex" },
  { id: "proj-b3", imageUrl: b3, alt: "Contemporary Commercial Complex" },
  { id: "proj-b1", imageUrl: b1, alt: "Aerial Glass-Roof Masterplan" },
  { id: "proj-b2", imageUrl: b2, alt: "Urban Campus & Station Masterplan" },
  { id: "proj-p16", imageUrl: p16, alt: "Hillside Cottage Resort" },
  { id: "proj-p18", imageUrl: p18, alt: "ITI College Institutional Campus" },
  { id: "proj-p9", imageUrl: p9, alt: "Vishwanath Academy Campus" },
  { id: "proj-p1", imageUrl: p1, alt: "Mandi Gate Architecture" },
  { id: "proj-p2", imageUrl: p2, alt: "Shopping Arcade, Aliganj" },
  { id: "proj-p4", imageUrl: p4, alt: "Rohit Tower Commercial Project" },
  { id: "proj-p7", imageUrl: p7, alt: "Shopping Complex Design" },
  { id: "proj-p8", imageUrl: p8, alt: "Temple Architecture, Gosaiganj" },
  { id: "proj-p10", imageUrl: p10, alt: "Ashram Complex Design" },
  { id: "proj-p11", imageUrl: p11, alt: "Bank Building, Madurai" },
  { id: "proj-p14", imageUrl: p14, alt: "Hospitality Interior Design" },
  { id: "proj-p5", imageUrl: p5, alt: "RCF Lalganj Residence" },
  { id: "proj-p6", imageUrl: p6, alt: "Residence at Gomti Nagar" },
  { id: "proj-p13", imageUrl: p13, alt: "Residence, Gomti Nagar" },
  { id: "proj-p3", imageUrl: p3, alt: "Residence Interior, Lakhimpur" },
  { id: "proj-p12", imageUrl: p12, alt: "Farm House, Kursi Road" },
  { id: "proj-p15", imageUrl: p15, alt: "Mr. Rastogi Residence" },
  { id: "proj-p17", imageUrl: p17, alt: "Ice Factory Industrial Project" },
];

const EXTRA_RESORT_RENDER_PHOTOS = [
  {
    id: "mb-cottage-row",
    imageUrl: "/projects/mountain-breeze/image26.webp",
    alt: "Mountain Breeze — Cottage Row Evening View",
  },
  {
    id: "mb-cottage-back",
    imageUrl: "/projects/mountain-breeze/image21.webp",
    alt: "Mountain Breeze — Modern Rustic Cottage Elevation",
  },
  {
    id: "mb-cottage-a",
    imageUrl: "/projects/mountain-breeze/image11.webp",
    alt: "Mountain Breeze — Stepped Alpine Cottage Elevation",
  },
  {
    id: "mb-cottage-b",
    imageUrl: "/projects/mountain-breeze/image15.webp",
    alt: "Mountain Breeze — Contemporary Mountain Cottage",
  },
];

const GALLERY_VIDEO_URL =
  "https://res.cloudinary.com/diz0v7rws/video/upload/v1756900990/bky4belmi7xaje6qgjdb.mp4";

export default function Gallery() {
  const dispatch = useDispatch();
  const { galleryData } = useSelector((state) => state.data);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (!Array.isArray(galleryData) || galleryData.length === 0) {
      dispatch(fetchGalleryData());
    }
  }, [dispatch, galleryData]);

  // Combine API gallery photos + unique real project renders (strict URL deduplication)
  const allPhotos = useMemo(() => {
    const seen = new Set();
    const list = [];

    const pushUnique = (item) => {
      const url = String(item?.imageUrl || "").trim();
      if (!url || seen.has(url)) return;
      seen.add(url);
      list.push({
        id: item._id || item.id || url,
        imageUrl: url,
        alt: item.alt || item.title || "Agarwal & Associates Project",
      });
    };

    // 1) Live API gallery uploads (both photo & event)
    if (Array.isArray(galleryData)) {
      galleryData.forEach(pushUnique);
    }

    // 2) Distinct Mountain Breeze architectural cottage renders
    EXTRA_RESORT_RENDER_PHOTOS.forEach(pushUnique);

    // 3) Firm's local project portfolio renders (b1-b4, p1-p18)
    LOCAL_PROJECT_PHOTOS.forEach(pushUnique);

    return list;
  }, [galleryData]);

  const openModal = useCallback((index) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const goToPrevious = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setCurrentImageIndex((prev) =>
        prev === 0 ? allPhotos.length - 1 : prev - 1
      );
    },
    [allPhotos.length]
  );

  const goToNext = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setCurrentImageIndex((prev) =>
        prev === allPhotos.length - 1 ? 0 : prev + 1
      );
    },
    [allPhotos.length]
  );

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") goToPrevious();
      else if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, closeModal, goToPrevious, goToNext]);

  const activePhoto = allPhotos[currentImageIndex];

  return (
    <div
      className="bg-[#F9F7F3] text-[#171717] min-h-screen overflow-x-clip"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <Breadcrumb
        title="Visual Stories"
        items={[{ name: "Gallery", path: "/gallery" }]}
      />

      <section className="relative py-10 md:py-12 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRID_STYLE}
        />

        <div className="relative z-10 container mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          {/* Clean Balanced Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {allPhotos.map((image, index) => (
              <Reveal
                key={image.id}
                variant="up"
                delay={Math.min((index % 3) * 60, 150)}
                duration={600}
              >
                <button
                  type="button"
                  onClick={() => openModal(index)}
                  className="group relative block w-full bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#9E1C22]/50 p-2 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.16)] hover:shadow-[0_22px_44px_-20px_rgba(28,25,23,0.24)] hover:-translate-y-1 transition-all duration-300 text-left cursor-zoom-in"
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#1C1917]">
                    <img
                      src={image.imageUrl}
                      alt={image.alt}
                      loading={index < 6 ? "eager" : "lazy"}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-white/95 text-[#171717] group-hover:bg-[#9E1C22] group-hover:text-white flex items-center justify-center shadow-lg transition-colors">
                        <Maximize2 size={17} />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}

            {/* Project Walkthrough Video Card */}
            <div className="sm:col-span-2 lg:col-span-3 bg-white rounded-2xl border border-[#E5E0D8] p-2.5 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.16)]">
              <div className="aspect-video max-h-[520px] w-full rounded-xl overflow-hidden bg-black mx-auto">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                  src={GALLERY_VIDEO_URL}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portal Fullscreen Lightbox (Always Above Navbar) */}
      {isModalOpen &&
        activePhoto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery Image Lightbox"
            onClick={closeModal}
            className="fixed inset-0 z-[10000] bg-black/94 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6"
          >
            <div
              className="w-full max-w-6xl flex items-center justify-between text-white gap-4 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono tracking-widest text-white/90 bg-white/15 px-3 py-1.5 rounded-full shrink-0">
                  {String(currentImageIndex + 1).padStart(2, "0")} /{" "}
                  {String(allPhotos.length).padStart(2, "0")}
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/90 truncate">
                  {activePhoto.alt}
                </span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close gallery viewer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#9E1C22] hover:bg-[#C81018] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer shrink-0 shadow-lg"
              >
                <X size={16} />
                <span>Close</span>
              </button>
            </div>

            <div
              className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              {allPhotos.length > 1 && (
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous image"
                  className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#9E1C22] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                key={activePhoto.imageUrl}
                src={activePhoto.imageUrl}
                alt={activePhoto.alt}
                className="max-h-[76vh] max-w-[88vw] w-auto h-auto min-w-[min(80vw,480px)] object-contain rounded-xl shadow-2xl"
              />

              {allPhotos.length > 1 && (
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next image"
                  className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#9E1C22] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-white/75 text-center max-w-xl shrink-0">
              {activePhoto.alt} &nbsp;·&nbsp; Click outside or press Esc to close
            </p>
          </div>,
          document.body
        )}
    </div>
  );
}
