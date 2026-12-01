import Catalog from "@/components/Products/Catalog";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import RadioBlueprint from "@/components/ui/RadioBlueprint";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | Products",
  description: "Integrated radio systems, UAV modules, industrial radios, smart metering, repeaters, and OEM solutions. Secure encrypted communication.",
  keywords: [
    "radio communication products",
    "tactical radio systems",
    "UAV radio modules",
    "industrial radio equipment",
    "smart metering solutions",
    "frequency hopping radios",
    "encrypted communication devices",
    "DMR handheld radios",
    "OEM radio solutions",
  ],
  canonicalPath: "/products/",
  ogImage: `${SITE_URL}/images/products/integrated-radio-systems-light.webp`,
});

export default function Products() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <PageHero
        title="Products"
        lead="Explore our innovative product lineup designed to meet your needs"
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Products" }]}
      />
      <Catalog />
      <CtaBand media={<RadioBlueprint />} />
    </main>
  );
}
