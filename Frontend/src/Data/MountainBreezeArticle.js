const BASE = "/projects/mountain-breeze";

const mountainBreezeArticle = {
  slug: "mountain-breeze-jeolikot",
  subtitle: "Contemporary Mountain Living — Cottage Architecture & Resort Development",
  tagline: "Experience the Mountains. Embrace the Comfort. Live the Breeze.",
  badge: "Existing Resort Project",
  location: "Village Chopra, Jeolikot, District Nainital, Uttarakhand",
  stats: [
    { label: "Site Area", value: "~26 Nali" },
    { label: "Total Rooms", value: "60 Rooms" },
    { label: "Built-Up Area", value: "51,000 sq. ft." },
    { label: "Cottage Types", value: "04 Typologies" },
  ],
  coverImages: [
    { src: `${BASE}/image1.webp`, caption: "Mountain Breeze Resort — Jeolikot, Uttarakhand" },
    { src: `${BASE}/image3.webp`, caption: "Resort Architectural Context & Hillside Setting" },
  ],
  overview:
    "Mountain Breeze Resort at Jeolikot is an existing hospitality project set within the scenic mountain landscape of Uttarakhand. The resort's cottage architecture brings together the character of a hillside retreat and the comfort of contemporary accommodation. The collection showcases four cottage typologies—Cottage-A, Cottage-B, Cottage-C and Cottage-D—through architectural plans, elevations and building sections.",
  approach:
    "The architectural language is shaped by the mountain setting, with sloping and pitched roof profiles, stepped building forms, balconies and terrace areas. The drawings illustrate how the cottage types are organised across different levels and how the built forms respond to the terrain. Together, the four typologies create a varied yet coherent resort accommodation experience.",
  sitePlan: {
    title: "Overall Resort Site Plan",
    description:
      "The overall site plan presents the resort in its hillside setting, illustrating the site boundary, internal circulation roads, cottage clusters, landscape areas, retaining walls, level changes and relationship with the adjoining river edge. It provides the overall spatial context for the accommodation and shared facilities.",
    highlights: [
      { label: "Site Boundary & Terrain", detail: "Stepped hillside contours & perimeter demarcation" },
      { label: "Internal Circulation", detail: "Planned approach roads connecting arrival to upper clusters" },
      { label: "Cottage Clusters", detail: "Grouped accommodation blocks oriented for hill & river views" },
      { label: "Retaining Walls & Levels", detail: "Multi-level terrace planning engineered for sloping terrain" },
      { label: "Landscape & Leisure", detail: "Central landscaped greens, pool deck & shared outdoor zones" },
      { label: "River Edge Context", detail: "Direct visual and spatial relationship with the adjoining river" },
    ],
    image: `${BASE}/image2.webp`,
    caption: "Mountain Breeze Resort – Overall Site Plan",
  },
  partyHall: {
    title: "Party Hall & Banquet Facilities",
    description:
      "The party hall block is organised across multiple levels to respond to the sloping site. The ground floor accommodates the office, while the upper floors provide two banquet halls supported by a kitchen. A rooftop terrace adds an outdoor gathering space. The elevation and section illustrate the stepped relationship with the natural terrain, floor levels and retaining-wall treatment.",
    items: [
      { src: `${BASE}/image4.webp`, caption: "Building Section Showing Levels and Retaining Walls" },
      { src: `${BASE}/image5.webp`, caption: "Exterior Elevation on Sloping Terrain" },
      { src: `${BASE}/image6.webp`, caption: "Rooftop Terrace Layout" },
      { src: `${BASE}/image7.webp`, caption: "Second Floor Hall-2 Layout" },
      { src: `${BASE}/image8.webp`, caption: "First Floor Hall-1 and Kitchen Layout" },
      { src: `${BASE}/image9.webp`, caption: "Ground Floor Office Layout" },
    ],
  },
  cottages: [
    {
      id: "cottage-a",
      code: "COTTAGE-A",
      name: "Stepped Alpine Cottage Design",
      description:
        "A stepped alpine-inspired cottage typology expressed through multi-level planning, pitched roof forms and sections that illustrate its relationship with the sloping site. The drawings document the floor-plan arrangement, external character and sectional organisation.",
      items: [
        { src: `${BASE}/image10.webp`, caption: "Architectural floor plans" },
        { src: `${BASE}/image11.webp`, caption: "Stepped alpine cottage elevation" },
        { src: `${BASE}/image12.webp`, caption: "Four-level section responding to the sloping site" },
        { src: `${BASE}/image13.webp`, caption: "Architectural sections B-B' and A-A'" },
      ],
    },
    {
      id: "cottage-b",
      code: "COTTAGE-B",
      name: "Contemporary Mountain Cottage",
      description:
        "A contemporary mountain cottage typology combining a clear accommodation layout with a pitched-roof profile and balcony-led elevations. The plans and sections communicate the building's internal organisation and vertical relationships.",
      items: [
        { src: `${BASE}/image14.webp`, caption: "Colour-coded architectural floor plan" },
        { src: `${BASE}/image15.webp`, caption: "Modern Cottage-B elevation" },
        { src: `${BASE}/image16.webp`, caption: "Detailed building section B-B'" },
        { src: `${BASE}/image17.webp`, caption: "Multilevel architectural section" },
      ],
    },
    {
      id: "cottage-c",
      code: "COTTAGE-C",
      name: "Modern Rustic Cottage Architecture",
      description:
        "A modern rustic cottage typology presented through ground- and first-floor plans, front and rear elevations, and detailed sections. The architectural drawings highlight the two-storey arrangement and the relationship between interior spaces and the external form.",
      items: [
        { src: `${BASE}/image18.webp`, caption: "Ground-floor plan" },
        { src: `${BASE}/image19.webp`, caption: "First-floor plan" },
        { src: `${BASE}/image20.webp`, caption: "Modern rustic front elevation" },
        { src: `${BASE}/image21.webp`, caption: "Back elevation – evening view" },
        { src: `${BASE}/image22.webp`, caption: "Two-storey building section A-A'" },
        { src: `${BASE}/image23.webp`, caption: "Detailed house section B-B'" },
      ],
    },
    {
      id: "cottage-d",
      code: "COTTAGE-D",
      name: "Two-Storey Cottage with Terrace Spaces",
      description:
        "A two-storey cottage typology that incorporates terrace spaces as an extension of the accommodation. The plans, evening elevation and sectional cutaway illustrate the layout, outdoor areas and vertical arrangement of the cottage.",
      items: [
        { src: `${BASE}/image24.webp`, caption: "Ground-floor plan" },
        { src: `${BASE}/image25.webp`, caption: "First-floor plan with terraces and landscaping" },
        { src: `${BASE}/image26.webp`, caption: "Cottage row – evening view" },
        { src: `${BASE}/image27.webp`, caption: "Two-storey bedroom sectional cutaway" },
      ],
    },
  ],
  retreatSummary:
    "Through its four cottage typologies, Mountain Breeze Resort presents a varied architectural response to the character of Jeolikot. The combination of hillside-sensitive building forms, pitched roofs, balconies and terraces gives the accommodation a distinct mountain identity while maintaining a consistent resort character.",
  photoGallery: {
    title: "Existing Resort Photographic Gallery",
    description:
      "The following photographs document the existing hospitality spaces and guest experiences at Mountain Breeze Resort, Jeolikot. The gallery showcases event and wedding settings, outdoor leisure areas, swimming pool facilities, guest-room interiors, banquet spaces and dining areas.",
    items: [
      { src: `${BASE}/image28.webp`, caption: "Outdoor banquet and celebration setup" },
      { src: `${BASE}/image29.webp`, caption: "Landscaped wedding lawn with mountain views" },
      { src: `${BASE}/image30.webp`, caption: "Swimming pool deck and outdoor leisure seating" },
      { src: `${BASE}/image31.webp`, caption: "Resort outdoor dining and illuminated evening ambience" },
      { src: `${BASE}/image32.webp`, caption: "Guest bedroom interior" },
      { src: `${BASE}/image33.webp`, caption: "Indoor banquet hall and event seating" },
      { src: `${BASE}/image34.webp`, caption: "Restaurant seating with scenic outdoor views" },
      { src: `${BASE}/image35.webp`, caption: "Outdoor lawn arranged for events" },
      { src: `${BASE}/image36.webp`, caption: "Guest bedroom with timber ceiling and mountain outlook" },
      { src: `${BASE}/image37.webp`, caption: "Swimming pool and landscaped resort deck" },
    ],
  },
};

export const PROJECT_MONOGRAPHS = {
  "mountain-breeze-jeolikot": mountainBreezeArticle,
};

export default mountainBreezeArticle;
