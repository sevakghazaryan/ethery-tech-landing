// Structured, scannable views of the product and solution data in data.tsx.
// Every value below is taken from the existing product/solution copy; nothing
// here is a new claim. Rows a buyer would expect but that are not published yet
// (bands, encryption standard, size/weight/power) are deliberately left out.

import { ProductItems, ProductSections, SolutionsItems } from "@/app/api/data";

export type Spec = { label: string; value: string };
export type Highlight = { value: string; label: string };

type ProductFacts = {
  /** Short distinguishing spec shown on product cards. */
  keySpec: string;
  /** 2–4 headline figures for the product page. */
  highlights: Highlight[];
  /** Specification table rows. */
  specs: Spec[];
  /** Short line for the at-a-glance comparison table. */
  range: string;
  dataRate: string;
};

export const productFacts: Record<string, ProductFacts> = {
  "et-net-100": {
    keySpec: "10 km base–base",
    highlights: [
      { value: "10 km", label: "Base ↔ base / endpoint" },
      { value: "5 km", label: "Handheld ↔ base" },
      { value: "0.7 Mbps", label: "Base / endpoint data rate" },
      { value: "FHSS", label: "Frequency hopping + encryption" },
    ],
    specs: [
      { label: "System", value: "Endpoints, base stations, handheld devices and software suite" },
      { label: "Coverage", value: "Up to 5 km handheld–base; up to 10 km base–base / endpoint" },
      { label: "Data rate", value: "0.35 Mbps handheld; 0.7 Mbps base station / endpoint" },
      { label: "Security", value: "Frequency hopping with encryption" },
      { label: "Traffic", value: "Real-time chat, voice messages, video and file transfer" },
      { label: "Build", value: "Rugged design for defense, industrial and field deployments" },
    ],
    range: "5 km / 10 km",
    dataRate: "0.35 / 0.7 Mbps",
  },
  "et-net-200": {
    keySpec: "Real-time voice",
    highlights: [
      { value: "Live voice", label: "Real-time voice between all devices on a base" },
      { value: "10 km", label: "Base ↔ base / endpoint" },
      { value: "5 km", label: "Handheld ↔ base" },
      { value: "0.7 Mbps", label: "Base / endpoint data rate" },
    ],
    specs: [
      { label: "System", value: "Endpoints, base stations, handheld devices and software suite" },
      { label: "Voice", value: "Real-time voice between all devices connected to the same base station" },
      { label: "Coverage", value: "Up to 5 km handheld–base; up to 10 km base–base / endpoint" },
      { label: "Data rate", value: "0.35 Mbps handheld; 0.7 Mbps base station / endpoint" },
      { label: "Security", value: "Frequency hopping with encryption" },
      { label: "Traffic", value: "Chat, voice messages, video, file transfer and live voice" },
    ],
    range: "5 km / 10 km",
    dataRate: "0.35 / 0.7 Mbps",
  },
  "et-dmr-100": {
    keySpec: "MIL-STD-810G",
    highlights: [
      { value: "50 km", label: "Line-of-sight range" },
      { value: "5 km", label: "Obstructed / urban range" },
      { value: "MIL-STD-810G", label: "Compliant rugged handheld" },
      { value: "DMR", label: "Single-band or FHSS modes" },
    ],
    specs: [
      { label: "Standard", value: "Digital Mobile Radio (DMR) compatible handheld" },
      { label: "Modes", value: "Single-band or frequency hopping (FHSS)" },
      { label: "Range", value: "Up to 50 km line-of-sight; up to 5 km obstructed or urban" },
      { label: "Ruggedness", value: "MIL-STD-810G compliant; compact, rugged design" },
      { label: "Links", value: "Peer-to-peer between handhelds, or connected to tablets" },
      { label: "Traffic", value: "Secure, interference-resistant digital voice and data" },
    ],
    range: "50 km LOS / 5 km urban",
    dataRate: "—",
  },
  "et-air-100": {
    keySpec: "Up to 100 km",
    highlights: [
      { value: "100 km", label: "Link range" },
      { value: "2.2 Mbps", label: "Single-band data rate" },
      { value: "0.7 Mbps", label: "Frequency-hopping data rate" },
      { value: "3-in-1", label: "Telemetry, command and payload" },
    ],
    specs: [
      { label: "Application", value: "UAV telemetry, command/control and payload data in one module" },
      { label: "Range", value: "Up to 100 km" },
      { label: "Data rate", value: "Up to 2.2 Mbps single-band; 0.7 Mbps frequency hopping" },
      { label: "Modes", value: "Single-band or frequency hopping, configurable modulation" },
      { label: "Traffic", value: "Telemetry, command and file transfer (photos, video) simultaneously" },
      { label: "Form factor", value: "Compact, efficient design for UAV integration" },
    ],
    range: "100 km",
    dataRate: "2.2 / 0.7 Mbps",
  },
  "et-industrial-100": {
    keySpec: "Up to 2 km",
    highlights: [
      { value: "2 km", label: "Working distance" },
      { value: "BLE / Wi-Fi", label: "Bluetooth, BLE or Wi-Fi integration" },
      { value: "PtMP", label: "Point-to-point or point-to-multipoint" },
    ],
    specs: [
      { label: "Application", value: "Industrial automation, monitoring and process control" },
      { label: "Range", value: "Up to 2 km" },
      { label: "Topology", value: "Point-to-point or point-to-multipoint links" },
      { label: "Integration", value: "Bluetooth, BLE or Wi-Fi; legacy equipment and IIoT" },
      { label: "Environment", value: "Stable in interference-rich conditions; compact, rugged" },
    ],
    range: "2 km",
    dataRate: "—",
  },
  "et-bridge-100": {
    keySpec: "Up to 50 km",
    highlights: [
      { value: "50 km", label: "Coverage extension" },
      { value: "FHSS", label: "Frequency hopping or single-band" },
      { value: "NLOS", label: "Built for line-of-sight limits" },
    ],
    specs: [
      { label: "Function", value: "Repeater relaying between endpoints and base stations" },
      { label: "Coverage", value: "Extends network coverage up to 50 km" },
      { label: "Modes", value: "Frequency hopping or single-band" },
      { label: "Environment", value: "Rugged or obstructed terrain with line-of-sight limitations" },
    ],
    range: "+50 km extension",
    dataRate: "—",
  },
  "et-meter-100": {
    keySpec: "15-yr battery",
    highlights: [
      { value: "15 yrs", label: "Battery life" },
      { value: "Mesh", label: "Mesh network topology" },
      { value: "3 utilities", label: "Electricity, water and gas" },
    ],
    specs: [
      { label: "Application", value: "Smart metering and utility data reporting" },
      { label: "Topology", value: "Mesh networks to maximise coverage" },
      { label: "Power", value: "Ultra-low power; battery life up to 15 years" },
      { label: "Utilities", value: "Electricity, water or gas" },
      { label: "Scale", value: "Small to nationwide deployments" },
    ],
    range: "Mesh",
    dataRate: "—",
  },
  "et-platform-100": {
    keySpec: "HW + SW module",
    highlights: [
      { value: "HW + SW", label: "Complete OEM radio module" },
      { value: "Multi-use", label: "Control, data and telemetry" },
      { value: "OEM", label: "Integrates into third-party equipment" },
    ],
    specs: [
      { label: "Package", value: "Complete OEM radio module with hardware and software components" },
      { label: "Architecture", value: "Flexible, multi-purpose; configurable software stack" },
      { label: "Use cases", value: "Industrial automation, UAVs, smart utilities and custom devices" },
      { label: "Integration", value: "Built for third-party systems and equipment" },
    ],
    range: "—",
    dataRate: "—",
  },
};

export type Product = (typeof ProductItems)[number];
export type Solution = (typeof SolutionsItems)[number];

/** Product family (from the Products page sections) for a product id. */
export function familyOf(productId: string): string {
  const section = ProductSections.find((s) => s.relatedProducts.some((p) => p.link === productId));
  return section ? section.title.trim() : "Product";
}

/** URL-safe anchor for a product family section. */
export function familyAnchor(title: string): string {
  return title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** Solutions whose related products include this product. */
export function solutionsUsing(productId: string): Solution[] {
  return SolutionsItems.filter((s) => s.relatedProducts?.some((p) => p.link === productId));
}

/** First sentence of a solution's copy, used as its one-line summary. */
export function summaryOf(solution: Solution): string {
  const first = solution.details.split(/(?<=[.!?])\s+/)[0];
  return first;
}

/** One-line summaries for solution tiles, condensed from each solution's own copy. */
export const solutionLine: Record<string, string> = {
  "defense-military": "Encrypted links that resist interception and jamming, for command and control in the field.",
  "uav-drone": "Telemetry, control and payload data over long-range, interference-resistant links.",
  "industrial-automation": "Secure, stable wireless for automation, monitoring and IIoT.",
  "energy-utilities": "Low-power mesh communication for electricity, water and gas metering.",
  "oem-solutions": "Radio hardware and software built into your own product.",
};

/** Short labels for the solution tiles. */
export const solutionTag: Record<string, string> = {
  "defense-military": "Defense & military",
  "uav-drone": "UAV / drones",
  "industrial-automation": "Industrial",
  "energy-utilities": "Utilities",
  "oem-solutions": "OEM",
};
