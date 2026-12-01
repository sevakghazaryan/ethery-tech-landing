// Scannable views of the product and solution data in data.tsx.
//
// Rule: nothing here is new content. Every value and label is copied from the
// existing product copy (data.tsx features/descriptions) or from the existing
// page metadata, keeping qualifiers such as "up to". Figures that are not
// published (bands, encryption standard, size/weight/power) are left out.

import { ProductSections, SolutionsItems } from "@/app/api/data";

export type Highlight = { value: string; label: string };

type ProductFacts = {
  /** Short distinguishing fact shown on product cards (verbatim from the features). */
  keySpec: string;
  /** Headline figures for the product page; values and labels from the features. */
  highlights: Highlight[];
  /** Comparison-table cells, copied from the features list. */
  range: string;
  dataRate: string;
  /** Operating mode / topology, from the features or description. */
  mode: string;
  /** What it is built for, from the features. */
  builtFor: string;
};

export const productFacts: Record<string, ProductFacts> = {
  "et-net-100": {
    keySpec: "10 km (base–base/endpoint)",
    highlights: [
      { value: "10 km", label: "base–base / endpoint" },
      { value: "5 km", label: "handheld–base" },
      { value: "0.7 Mbps", label: "base / endpoint" },
      { value: "0.35 Mbps", label: "mobile" },
    ],
    range: "5 km (handheld–base), 10 km (base–base/endpoint)",
    dataRate: "0.35 Mbps (mobile), 0.7 Mbps (base/endpoint)",
    mode: "Frequency hopping with encryption",
    builtFor: "Defense, industrial, and field deployments",
  },
  "et-net-200": {
    keySpec: "Real-time voice",
    highlights: [
      { value: "10 km", label: "base–base / endpoint" },
      { value: "5 km", label: "handheld–base" },
      { value: "0.7 Mbps", label: "base / endpoint" },
      { value: "0.35 Mbps", label: "mobile" },
    ],
    range: "5 km (handheld–base), 10 km (base–base/endpoint)",
    dataRate: "0.35 Mbps (mobile), 0.7 Mbps (base/endpoint)",
    mode: "Frequency hopping with encryption",
    builtFor: "Field teams requiring both data and live voice communication",
  },
  "et-dmr-100": {
    keySpec: "MIL-STD-810G",
    highlights: [
      { value: "Up to 50 km", label: "in line-of-sight environments" },
      { value: "Up to 5 km", label: "obstructed or urban areas" },
      { value: "MIL-STD-810G", label: "compliant" },
    ],
    range: "Up to 50 km in line-of-sight environments; up to 5 km obstructed or urban areas",
    dataRate: "—",
    mode: "Single-band or FHSS modes",
    builtFor: "Field and tactical use",
  },
  "et-air-100": {
    keySpec: "Coverage up to 100 km",
    highlights: [
      { value: "Up to 100 km", label: "coverage" },
      { value: "2.2 Mbps", label: "single-band" },
      { value: "0.7 Mbps", label: "frequency-hopping" },
    ],
    range: "Up to 100 km",
    dataRate: "2.2 Mbps (single-band), 0.7 Mbps (frequency-hopping)",
    mode: "Single-band or frequency-hopping operation",
    builtFor: "UAV integration",
  },
  "et-industrial-100": {
    keySpec: "Up to 2 km",
    highlights: [
      { value: "Up to 2 km", label: "communication range" },
      { value: "Bluetooth / BLE, Wi-Fi", label: "integration" },
    ],
    range: "Up to 2 km",
    dataRate: "—",
    mode: "Point-to-point or point-to-multipoint links",
    builtFor: "Industrial automation, monitoring, and control",
  },
  "et-bridge-100": {
    keySpec: "Up to 50 km",
    highlights: [
      { value: "Up to 50 km", label: "network coverage extension" },
      { value: "Frequency-hopping or single-band", label: "operating mode" },
    ],
    range: "Extends network coverage up to 50 km",
    dataRate: "—",
    mode: "Frequency-hopping or single-band mode",
    builtFor: "Rugged or obstructed areas",
  },
  "et-meter-100": {
    keySpec: "Battery life up to 15 years",
    highlights: [
      { value: "Up to 15 years", label: "battery life" },
      { value: "Mesh", label: "network topologies" },
    ],
    range: "—",
    dataRate: "—",
    mode: "Mesh network topologies",
    builtFor: "Electricity, water, or gas utilities",
  },
  "et-platform-100": {
    keySpec: "Hardware + software",
    highlights: [],
    range: "—",
    dataRate: "—",
    mode: "Configurable for different communication needs (control, data, telemetry)",
    builtFor: "Custom product development",
  },
};

/** Product family (the Products page section titles) for a product id. */
export function familyOf(productId: string): string {
  const section = ProductSections.find((s) => s.relatedProducts.some((p) => p.link === productId));
  return section ? section.title.trim() : "Products";
}

/** URL-safe anchor for a product family section. */
export function familyAnchor(title: string): string {
  return title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

type Solution = (typeof SolutionsItems)[number];

/** Solutions whose related products include this product. */
export function solutionsUsing(productId: string): Solution[] {
  return SolutionsItems.filter((s) => s.relatedProducts?.some((p) => p.link === productId));
}

/** First sentence of a solution's own copy, used as its short summary. */
export function summaryOf(solution: Solution): string {
  return solution.details.split(/(?<=[.!?])\s+/)[0];
}


/** Focal point / zoom per solution photo, so small crops keep the subject in frame. */
export const photoFocus: Record<string, string> = {
  "defense-military": "object-[62%_35%]",
  "uav-drone": "object-[50%_78%]",
  "industrial-automation": "object-[72%_30%]",
  "energy-utilities": "object-center",
  "oem-solutions": "object-center",
};
