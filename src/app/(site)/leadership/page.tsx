import Team from "@/components/Leadership/Team";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import RadioBlueprint from "@/components/ui/RadioBlueprint";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | Leadership Team",
  description: "Meet the visionary team at Ethery Tech. Experts in radio engineering, software architecture, hardware design, and wireless systems.",
  keywords: [
    "ethery tech leadership",
    "management team",
    "radio engineering experts",
    "wireless technology leaders",
    "CEO Narek Ghazaryan",
    "CTO Sargis Sargsyan",
  ],
  canonicalPath: "/leadership/",
  ogImage: `${SITE_URL}/images/leadership/narek.webp`,
});

export default function Leadership() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <PageHero
        title="Leadership"
        lead="Meet the visionary team driving innovation and growth"
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Leadership" }]}
      />
      <Team />
      <CtaBand media={<RadioBlueprint />} />
    </main>
  );
}
