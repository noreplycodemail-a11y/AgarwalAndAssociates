import React from "react";

const STROKE = "#82796E";
const ACCENT = "#B6242B";

const STRUCTURE = [
  "M40 190 L255 190 L320 153 L105 153 Z",
  "M40 190 V197 H255 L320 160 V153",
  "M255 190 V197",

  "M55 182 V110 H245 V182 Z",
  "M245 110 L305 76 V148 L245 182",

  "M43 104 L245 104 L317 63 L115 63 Z",
  "M43 104 V110 H245 L317 69 V63",
  "M245 104 V110",

  "M80 102 V42 H260 V102 Z",
  "M260 42 L305 16 V76 L260 102",

  "M68 35 H260 L317 3 H125 Z",
  "M68 35 V42 H260 L317 10 V3",
  "M260 35 V42",
];

const DETAILS = [
  "M68 120 H113 V182 H68 Z",
  "M123 120 H233 V182 H123 Z",
  "M160 120 V182",
  "M197 120 V182",

  "M91 50 H205 V96 H91 Z",
  "M129 50 V96",
  "M167 50 V96",

  "M215 50 V96",
  "M223 50 V96",
  "M231 50 V96",
  "M239 50 V96",
  "M247 50 V96",

  "M253 117 L295 93 V143 L253 167 Z",
  "M274 105 V155",

  "M269 48 L296 33 V70 L269 85 Z",
];

const DIMENSIONS = [
  "M40 210 H255",
  "M40 201 V216",
  "M255 201 V216",
  "M35 205 L45 215",
  "M250 205 L260 215",
  "M23 42 V190",
  "M18 42 H45",
  "M18 190 H35",
  "M18 37 L28 47",
  "M18 185 L28 195",
];

function VillaCanvas({ children, className }) {
  return (
    <svg
      viewBox="0 -8 360 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function StructuralPaths() {
  return (
    <g
      stroke={STROKE}
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {STRUCTURE.map((d, index) => (
        <path
          key={index}
          d={d}
          data-villa-stroke
        />
      ))}
    </g>
  );
}

function DetailPaths() {
  return (
    <g
      stroke={STROKE}
      strokeWidth="0.85"
      strokeLinejoin="round"
    >
      {DETAILS.map((d, index) => (
        <path
          key={index}
          d={d}
          data-villa-detail
        />
      ))}
    </g>
  );
}

// ========================================
// PHASE 01 — CONCEPT READY
// ========================================

export function VillaConceptSvg({ className = "" }) {
  return (
    <VillaCanvas className={className}>
      <StructuralPaths />

      <g
        stroke={STROKE}
        strokeWidth="0.65"
        strokeOpacity="0.55"
      >
        <path
          d="M68 120 H113 V182"
          data-villa-detail
        />

        <path
          d="M123 120 H233 V182"
          data-villa-detail
        />

        <path
          d="M91 50 H205 V96"
          data-villa-detail
        />

        <path
          d="M30 190 H335"
          data-villa-detail
        />
      </g>
    </VillaCanvas>
  );
}

// ========================================
// PHASE 02 — IDEA WORKS
// ========================================

export function VillaBlueprintSvg({ className = "" }) {
  return (
    <VillaCanvas className={className}>
      <StructuralPaths />
      <DetailPaths />

      <g
        stroke={ACCENT}
        strokeWidth="0.6"
        strokeOpacity="0.55"
      >
        {DIMENSIONS.map((d, index) => (
          <path
            key={index}
            d={d}
            data-villa-detail
          />
        ))}
      </g>
    </VillaCanvas>
  );
}

// ========================================
// SHARED 3D STRUCTURAL LAYERS
// ========================================

function VillaSurfaces({ completed = false }) {
  const frontWall = completed
    ? "#E4DED3"
    : "#F4F2ED";

  const sideWall = completed
    ? "#B6B1A7"
    : "#D6D3CC";

  const glass = completed
    ? "#B3CBD3"
    : "#E7E9E8";

  const timber = completed
    ? "#A47C58"
    : "#E0DCD5";

  return (
    <g
      stroke={STROKE}
      strokeWidth="0.85"
      strokeLinejoin="round"
    >
      {/* Foundation */}
      <g data-villa-layer="1">
        <path
          d="M40 190 H255 L320 153 H105 Z"
          fill="#E2DED6"
        />

        <path
          d="M40 190 V197 H255 V190 Z"
          fill="#C8C3B9"
        />

        <path
          d="M255 190 L320 153 V160 L255 197 Z"
          fill="#B9B4AB"
        />
      </g>

      {/* Ground Floor */}
      <g data-villa-layer="2">
        <path
          d="M55 182 V110 H245 V182 Z"
          fill={frontWall}
        />

        <path
          d="M245 110 L305 76 V148 L245 182 Z"
          fill={sideWall}
        />

        <path
          d="M68 120 H113 V182 H68 Z"
          fill={timber}
        />

        <path
          d="M123 120 H233 V182 H123 Z"
          fill={glass}
        />

        <path
          d="M160 120 V182 M197 120 V182"
          stroke="#746E65"
        />

        <path
          d="M253 117 L295 93 V143 L253 167 Z"
          fill={glass}
        />

        <path d="M274 105 V155" />
      </g>

      {/* Middle Slab */}
      <g data-villa-layer="3">
        <path
          d="M43 104 H245 L317 63 H115 Z"
          fill="#F7F5F0"
        />

        <path
          d="M43 104 V110 H245 V104 Z"
          fill="#E1DED6"
        />

        <path
          d="M245 104 L317 63 V69 L245 110 Z"
          fill="#BEB9B0"
        />
      </g>

      {/* Upper Floor */}
      <g data-villa-layer="4">
        <path
          d="M80 102 V42 H260 V102 Z"
          fill={frontWall}
        />

        <path
          d="M260 42 L305 16 V76 L260 102 Z"
          fill={sideWall}
        />

        <path
          d="M91 50 H205 V96 H91 Z"
          fill={glass}
        />

        <path d="M129 50 V96 M167 50 V96" />

        <path
          d="M269 48 L296 33 V70 L269 85 Z"
          fill={glass}
        />

        {[215, 223, 231, 239, 247].map((x) => (
          <rect
            key={x}
            x={x}
            y="50"
            width="4"
            height="46"
            fill={timber}
          />
        ))}
      </g>

      {/* Roof */}
      <g data-villa-layer="5">
        <path
          d="M68 35 H260 L317 3 H125 Z"
          fill="#F7F5F0"
        />

        <path
          d="M68 35 V42 H260 V35 Z"
          fill="#E2DED6"
        />

        <path
          d="M260 35 L317 3 V10 L260 42 Z"
          fill="#BDB8AE"
        />
      </g>
    </g>
  );
}

// ========================================
// PHASE 03 — PROTOTYPING IDEAS
// ========================================

export function VillaModelSvg({ className = "" }) {
  return (
    <VillaCanvas className={className}>
      <VillaSurfaces />
    </VillaCanvas>
  );
}

// ========================================
// PHASE 04 — EXECUTION
// ========================================

export function VillaCompletedSvg({ className = "" }) {
  return (
    <VillaCanvas className={className}>
      <StructuralPaths />

      <VillaSurfaces completed />

      {/* Glass Reflections */}
      <g
        data-villa-material="glass"
        fill="#FFFFFF"
        fillOpacity="0.32"
      >
        <path d="M130 182 L157 120 H170 L143 182 Z" />

        <path d="M184 182 L211 120 H224 L197 182 Z" />

        <path d="M96 96 L116 50 H130 L110 96 Z" />

        <path d="M150 96 L170 50 H183 L163 96 Z" />
      </g>

      {/* Timber Details */}
      <g
        data-villa-material="wood"
        stroke="#76563C"
        strokeWidth="0.8"
      >
        <path d="M80 122 V180 M91 122 V180 M102 122 V180" />
      </g>
    </VillaCanvas>
  );
}