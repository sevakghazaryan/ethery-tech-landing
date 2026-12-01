import List from "@/components/Solutions/List";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import RadioBlueprint from "@/components/ui/RadioBlueprint";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | Solutions",
  description: "Secure radio solutions for Defense, UAV/Drone, Industrial Automation, Energy & Utilities, Smart Metering, and Custom OEM applications.",
  keywords: [
    "radio communication solutions",
    "defense communication systems",
    "military tactical radios",
    "UAV drone communication",
    "industrial automation wireless",
    "smart metering solutions",
    "utility communication networks",
    "OEM radio solutions",
    "custom wireless systems",
  ],
  canonicalPath: "/solutions/",
  ogImage: `${SITE_URL}/images/solutions/soldiers-special-forces-wars-desertthailand-peoplearmy-soldier-use-laptop-see-map-with-satelliteusing-radio-communication-military-operation.webp`,
});

export default function Solutions() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <PageHero
        title="Solutions"
        lead="From airborne systems to fixed infrastructure-take control of how and where you connect."
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Solutions" }]}
      />
      <List />
      <CtaBand media={<RadioBlueprint />} />
    </main>
  );
}
